// ============================================
// NAVBAR MANAGER - DYNAMIC NAVBAR HANDLER
// ============================================
// Lines 1-400

class NavbarManager {
  constructor() {
    this.currentUser = null;
    this.currentRole = 'public';
    this.navContainer = null;
    this.init();
  }

  // Initialize navbar on page load
  init() {
    console.log('🔄 Initializing NavbarManager...');
    
    // Check if navbar container exists
    if (!document.getElementById('navbar-container')) {
      console.error('❌ #navbar-container not found in HTML');
      return;
    }

    this.detectUserAndRole();
    this.renderNavbar();
    this.attachEventListeners();
    this.protectPage();
    console.log('✅ NavbarManager initialized for role:', this.currentRole);
  }

  // Detect current user and role from localStorage
  detectUserAndRole() {
    try {
      // Check for donor user
      const donorUser = localStorage.getItem('donorUser');
      const restaurantUser = localStorage.getItem('restaurantUser');

      if (donorUser) {
        this.currentUser = JSON.parse(donorUser);
        this.currentRole = this.currentUser.userType || 'donor';
      } else if (restaurantUser) {
        this.currentUser = JSON.parse(restaurantUser);
        this.currentRole = this.currentUser.userType || 'restaurant';
      } else {
        this.currentRole = 'public';
        this.currentUser = null;
      }

      console.log('User detected:', this.currentUser);
    } catch (error) {
      console.error('Error detecting user:', error);
      this.currentRole = 'public';
      this.currentUser = null;
    }
  }

  // Render navbar HTML
  renderNavbar() {
    const config = getNavConfig(this.currentRole);
    const navContainer = document.getElementById('navbar-container');

    const navbarHTML = `
      <!-- NAVBAR WRAPPER -->
      <nav class="cdms-navbar" id="cdms-navbar">
        <div class="navbar-container">
          <!-- LOGO SECTION -->
          <div class="navbar-logo">
            <a href="index.html" class="logo-text">
              <span class="logo-icon">🍽️</span>
              <span class="logo-name">CDMS</span>
            </a>
          </div>

          <!-- HAMBURGER MENU (MOBILE) -->
          <div class="hamburger-menu" id="hamburger-menu">
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
            <span class="hamburger-line"></span>
          </div>

          <!-- MENU ITEMS -->
          <div class="navbar-menu" id="navbar-menu">
            <ul class="navbar-list">
              ${config.menuItems
                .map(
                  (item) =>
                    `<li class="navbar-item">
                      <a href="${item.url}" class="navbar-link" data-requires-auth="${item.requiresAuth}">
                        <span class="navbar-icon">${item.icon}</span>
                        <span class="navbar-label">${item.label}</span>
                      </a>
                    </li>`
                )
                .join('')}
            </ul>

            <!-- FOOTER ITEMS (LOGOUT) -->
            <div class="navbar-footer">
              ${this.currentUser ? this.renderUserSection(config) : ''}
              ${config.footerItems
                ?.map(
                  (item) =>
                    `<button class="navbar-footer-item" data-action="${item.action}" title="${item.label}">
                      <span class="navbar-icon">${item.icon}</span>
                      <span class="navbar-label">${item.label}</span>
                    </button>`
                )
                .join('')}
            </div>
          </div>

          <!-- USER INFO (DESKTOP) -->
          <div class="navbar-user-info">
            ${this.currentUser ? this.renderUserSection(config) : ''}
          </div>
        </div>
      </nav>

      <!-- OVERLAY (MOBILE MENU) -->
      <div class="navbar-overlay" id="navbar-overlay"></div>
    `;

    navContainer.innerHTML = navbarHTML;
    this.navContainer = navContainer;
  }

  // Render user section (name, avatar, role badge)
  renderUserSection(config) {
    if (!this.currentUser) return '';

    return `
      <div class="user-section">
        <div class="user-avatar">
          ${this.currentUser.firstName[0].toUpperCase()}
        </div>
        <div class="user-details">
          <div class="user-name">${this.currentUser.firstName} ${this.currentUser.lastName}</div>
          <div class="user-role">
            <span class="role-badge">${config.icon} ${config.label}</span>
          </div>
        </div>
      </div>
    `;
  }

  // Attach event listeners to navbar
  attachEventListeners() {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger-menu');
    const menu = document.getElementById('navbar-menu');
    const overlay = document.getElementById('navbar-overlay');

    if (hamburger && menu) {
      hamburger.addEventListener('click', () => {
        menu.classList.toggle('active');
        hamburger.classList.toggle('active');
        overlay?.classList.toggle('active');
      });
    }

    // Close menu when clicking overlay
    if (overlay) {
      overlay.addEventListener('click', () => {
        menu?.classList.remove('active');
        hamburger?.classList.remove('active');
        overlay.classList.remove('active');
      });
    }

    // Close menu when clicking menu links
    document.querySelectorAll('.navbar-link').forEach((link) => {
      link.addEventListener('click', () => {
        menu?.classList.remove('active');
        hamburger?.classList.remove('active');
        overlay?.classList.remove('active');
      });
    });

    // Logout button
    document.querySelectorAll('[data-action="logout"]').forEach((btn) => {
      btn.addEventListener('click', () => this.handleLogout());
    });

    // Active link highlighting
    this.highlightActiveLink();
  }

  // Highlight current page in navbar
  highlightActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const urlParams = new URLSearchParams(window.location.search);
    const currentTab = urlParams.get('tab');

    document.querySelectorAll('.navbar-link').forEach((link) => {
      const href = link.getAttribute('href');
      const hrefPage = href.split('?')[0].split('/').pop();
      const hrefTab = new URLSearchParams(href.split('?')[1]).get('tab');

      if (currentPage === hrefPage) {
        if (currentTab && hrefTab === currentTab) {
          link.classList.add('active');
        } else if (!currentTab && !hrefTab) {
          link.classList.add('active');
        }
      }
    });
  }

  // Handle logout
  handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('donorUser');
      localStorage.removeItem('restaurantUser');
      localStorage.removeItem('donorToken');
      localStorage.removeItem('restaurantToken');
      
      console.log('✅ User logged out');
      window.location.href = 'index.html';
    }
  }

  // Protect pages based on role
  protectPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Define which pages require authentication
    const protectedPages = {
      'dashboard.html': ['donor', 'admin', 'manager'],
      'restaurant_dashboard.html': ['restaurant', 'admin'],
      'donate.html': ['donor', 'volunteer'],
    };

    if (protectedPages[currentPage]) {
      const allowedRoles = protectedPages[currentPage];

      if (this.currentRole === 'public') {
        console.warn('❌ Access denied. Redirecting to login...');
        window.location.href = 'login.html';
      } else if (!allowedRoles.includes(this.currentRole)) {
        console.warn('❌ Access denied for role:', this.currentRole);
        window.location.href = 'index.html';
      }
    }
  }
}

// Initialize navbar when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.navbarManager = new NavbarManager();
});
