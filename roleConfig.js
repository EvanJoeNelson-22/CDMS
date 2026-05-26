// ============================================
// ROLE-BASED NAVIGATION CONFIGURATION
// ============================================

const RoleNavConfig = {
  // Public/Not Logged In User
  public: {
    label: 'Public User',
    icon: '🌍',
    showUserInfo: false,
    menuItems: [
      { label: 'Home', url: 'index.html', icon: '🏠', requiresAuth: false },
      { label: 'About Us', url: 'Pages/about.html', icon: 'ℹ️', requiresAuth: false },
      { label: 'Campaigns', url: 'Pages/campaigns.html', icon: '🎯', requiresAuth: false },
      { label: 'Login', url: 'Pages/login.html', icon: '🔐', requiresAuth: false, isAuth: true },
      { label: 'Register', url: 'Pages/register.html', icon: '📝', requiresAuth: false, isAuth: true },
    ],
  },

  // Donor Role
  donor: {
    label: 'Donor',
    icon: '💝',
    showUserInfo: true,
    menuItems: [
      { label: 'Home', url: 'index.html', icon: '🏠', requiresAuth: false },
      { label: 'Dashboard', url: 'Pages/dashboard.html', icon: '📊', requiresAuth: true },
      { label: 'Make Donation', url: 'Pages/donate.html', icon: '💰', requiresAuth: true },
      { label: 'Campaigns', url: 'Pages/campaigns.html', icon: '🎯', requiresAuth: false },
      { label: 'My Donations', url: 'Pages/dashboard.html?tab=donations', icon: '📋', requiresAuth: true },
      { label: 'My Profile', url: 'Pages/dashboard.html?tab=profile', icon: '👤', requiresAuth: true },
      { label: 'Settings', url: 'Pages/dashboard.html?tab=settings', icon: '⚙️', requiresAuth: true },
    ],
    footerItems: [
      { label: 'Logout', action: 'logout', icon: '🚪' },
    ],
  },

  // Restaurant Role
  restaurant: {
    label: 'Restaurant',
    icon: '🍽️',
    showUserInfo: true,
    menuItems: [
      { label: 'Home', url: 'index.html', icon: '🏠', requiresAuth: false },
      { label: 'Dashboard', url: 'Pages/restaurant_dashboard.html', icon: '📊', requiresAuth: true },
      { label: 'Food Donations', url: 'Pages/restaurant_dashboard.html?tab=donations', icon: '📦', requiresAuth: true },
      { label: 'Donation History', url: 'Pages/restaurant_dashboard.html?tab=history', icon: '📜', requiresAuth: true },
      { label: 'Analytics', url: 'Pages/restaurant_dashboard.html?tab=analytics', icon: '📈', requiresAuth: true },
      { label: 'Profile', url: 'Pages/restaurant_dashboard.html?tab=profile', icon: '👤', requiresAuth: true },
      { label: 'Settings', url: 'Pages/restaurant_dashboard.html?tab=settings', icon: '⚙️', requiresAuth: true },
    ],
    footerItems: [
      { label: 'Logout', action: 'logout', icon: '🚪' },
    ],
  },

  // Admin Role
  admin: {
    label: 'Admin',
    icon: '👨‍💼',
    showUserInfo: true,
    menuItems: [
      { label: 'Dashboard', url: 'Pages/dashboard.html', icon: '📊', requiresAuth: true },
      { label: 'Users Management', url: 'Pages/dashboard.html?tab=users', icon: '👥', requiresAuth: true },
      { label: 'Restaurants', url: 'Pages/dashboard.html?tab=restaurants', icon: '🍽️', requiresAuth: true },
      { label: 'Donations', url: 'Pages/dashboard.html?tab=donations', icon: '📦', requiresAuth: true },
      { label: 'Reports', url: 'Pages/dashboard.html?tab=reports', icon: '📄', requiresAuth: true },
      { label: 'Analytics', url: 'Pages/dashboard.html?tab=analytics', icon: '📈', requiresAuth: true },
      { label: 'Settings', url: 'Pages/dashboard.html?tab=settings', icon: '⚙️', requiresAuth: true },
    ],
    footerItems: [
      { label: 'Logout', action: 'logout', icon: '🚪' },
    ],
  },

  // Manager Role
  manager: {
    label: 'Manager',
    icon: '🎯',
    showUserInfo: true,
    menuItems: [
      { label: 'Dashboard', url: 'Pages/dashboard.html', icon: '📊', requiresAuth: true },
      { label: 'Restaurants', url: 'Pages/dashboard.html?tab=restaurants', icon: '🍽️', requiresAuth: true },
      { label: 'Donations', url: 'Pages/dashboard.html?tab=donations', icon: '📦', requiresAuth: true },
      { label: 'Campaigns', url: 'Pages/campaigns.html', icon: '🎯', requiresAuth: true },
      { label: 'Reports', url: 'Pages/dashboard.html?tab=reports', icon: '📄', requiresAuth: true },
      { label: 'Analytics', url: 'Pages/dashboard.html?tab=analytics', icon: '📈', requiresAuth: true },
    ],
    footerItems: [
      { label: 'Logout', action: 'logout', icon: '🚪' },
    ],
  },
};

// Get config by role
function getNavConfig(role) {
  return RoleNavConfig[role] || RoleNavConfig.public;
}
