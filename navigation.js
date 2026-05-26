// =====================================================
// CDMS NAVIGATION & REDIRECTION FRAMEWORK
// =====================================================

const CDMSNav = {
    // Define all pages and their routes
    pages: {
        // Public pages
        HOME: 'index.html',
        CAMPAIGNS: 'campaigns.html',
        ABOUT: 'about.html',
        DONATE: 'donate.html',
        REGISTER: 'register.html',
        LOGIN: 'login.html',
        
        // Restaurant pages
        RESTAURANT_REGISTER: 'restaurant_register.html',
        RESTAURANT_LOGIN: 'restaurant_login.html',
        RESTAURANT_DASHBOARD: 'restaurant_dashboard.html',
        
        // Donor/User pages
        DASHBOARD: 'dashboard.html',
    },

    // Get current user info
    getCurrentUser() {
        const user = localStorage.getItem('donorUser');
        return user ? JSON.parse(user) : null;
    },

    // Check if user is logged in
    isLoggedIn() {
        return !!localStorage.getItem('donorUser');
    },

    // Get user role
    getUserRole() {
        const user = this.getCurrentUser();
        return user ? (user.userType || 'donor').toLowerCase() : null;
    },

    // Navigate to page
    goTo(pageName, params = {}) {
        let url = pageName;
        
        // Add query parameters
        if (Object.keys(params).length > 0) {
            const queryString = new URLSearchParams(params).toString();
            url += '?' + queryString;
        }
        
        window.location.href = url;
    },

    // Navigate with role check
    goToProtected(pageName, allowedRoles = []) {
        const currentRole = this.getUserRole();
        
        if (!this.isLoggedIn()) {
            alert('Please login first');
            this.goTo(this.pages.LOGIN);
            return;
        }
        
        if (allowedRoles.length > 0 && !allowedRoles.includes(currentRole)) {
            alert('You do not have permission to access this page');
            this.goTo(this.pages.HOME);
            return;
        }
        
        this.goTo(pageName);
    },

    // Smart redirect based on role
    redirectByRole() {
        const role = this.getUserRole();
        
        switch(role) {
            case 'admin':
            case 'manager':
                this.goTo(this.pages.DASHBOARD);
                break;
            case 'donor':
            case 'volunteer':
                this.goTo(this.pages.HOME);
                break;
            case 'beneficiary':
                this.goTo(this.pages.HOME);
                break;
            default:
                this.goTo(this.pages.LOGIN);
        }
    },

    // Logout
    logout() {
        localStorage.removeItem('donorUser');
        localStorage.removeItem('donorToken');
        localStorage.removeItem('cdms_current_user');
        alert('Logged out successfully');
        this.goTo(this.pages.HOME);
    },

    // Navigate to campaign donation
    goToCampaign(campaignId) {
        this.goTo(this.pages.DONATE, { campaign: campaignId });
    },

    // Initialize navigation sidebar
    initNavbar() {
        const user = this.getCurrentUser();
        const navMenu = document.getElementById('nav-menu');
        
        if (!navMenu) return;
        
        // Update nav based on login status
        if (!this.isLoggedIn()) {
            // Show login/register
            const loginBtn = navMenu.querySelector('[href*="login"]');
            if (loginBtn) loginBtn.style.display = 'block';
        } else {
            // Show logout button
            const loginBtn = navMenu.querySelector('[href*="login"]');
            if (loginBtn) {
                loginBtn.innerHTML = `<i class="fas fa-sign-out-alt"></i> Logout`;
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    this.logout();
                };
            }
        }
    }
};

// Navigation shortcuts
const Nav = {
    home: () => CDMSNav.goTo(CDMSNav.pages.HOME),
    campaigns: () => CDMSNav.goTo(CDMSNav.pages.CAMPAIGNS),
    about: () => CDMSNav.goTo(CDMSNav.pages.ABOUT),
    donate: () => CDMSNav.goTo(CDMSNav.pages.DONATE),
    register: () => CDMSNav.goTo(CDMSNav.pages.REGISTER),
    login: () => CDMSNav.goTo(CDMSNav.pages.LOGIN),
    dashboard: () => CDMSNav.goToProtected(CDMSNav.pages.DASHBOARD, ['admin', 'manager']),
    logout: () => CDMSNav.logout(),
    campaign: (id) => CDMSNav.goToCampaign(id),
    restaurantRegister: () => CDMSNav.goTo(CDMSNav.pages.RESTAURANT_REGISTER),
    restaurantLogin: () => CDMSNav.goTo(CDMSNav.pages.RESTAURANT_LOGIN),
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    CDMSNav.initNavbar();
});
