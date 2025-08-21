/**
 * Creator Flow Academy - Educators Hub
 * Main JavaScript Application Logic
 */

// Application State
const AppState = {
  currentScreen: "welcome",
  currentSection: "dashboard",
  user: {
    name: "",
    username: "",
    email: "",
    country: "",
    phone: "",
    students: 472,
    following: 1700,
    courses: 119,
    balance: 20934.98,
  },
  sidebarOpen: false,
  notificationsOpen: false,
  modals: {
    editProfile: false,
    uploadCourse: false,
    paymentMethod: false,
  },
  courses: [
    {
      id: 1,
      title: "UI/UX Design Masterclass",
      description: "Complete course for beginners",
      students: 1245,
      rating: 4.8,
      category: "Design",
      price: 89.99,
    },
    {
      id: 2,
      title: "JavaScript Fundamentals",
      description: "Learn programming basics",
      students: 856,
      rating: 4.6,
      category: "Programming",
      price: 69.99,
    },
  ],
  activities: [
    {
      id: 1,
      user: "Lauren Jase",
      action: "Lead 3 photos",
      time: "4 min ago",
      type: "media",
      unread: true,
    },
    {
      id: 2,
      user: "Janice789",
      action: "Commented on your post",
      content:
        "Great explanation! The design principles you shared really helped me understand the concept better.",
      time: "7 min ago",
      type: "comment",
      unread: false,
    },
  ],
  notifications: [
    {
      id: 1,
      icon: "fas fa-user-plus",
      content: "New student enrolled in UI/UX Course",
      time: "2 minutes ago",
      unread: true,
    },
    {
      id: 2,
      icon: "fas fa-comment",
      content: "New comment on your course",
      time: "1 hour ago",
      unread: false,
    },
    {
      id: 3,
      icon: "fas fa-dollar-sign",
      content: "Payment received: $89.99",
      time: "3 hours ago",
      unread: false,
    },
  ],
};

// Initialize Application
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
  setupEventListeners();
  loadUserData();
});

/**
 * Initialize the application
 */
function initializeApp() {
  // Hide loading screen after a short delay
  setTimeout(() => {
    const loadingScreen = document.getElementById("loading-screen");
    if (loadingScreen) {
      loadingScreen.classList.add("hidden");
    }
  }, 2000);

  // Initialize sidebar overlay for mobile
  createSidebarOverlay();

  // Initialize drag and drop
  initializeDragAndDrop();

  // Initialize charts
  initializeCharts();

  // Load saved state from localStorage
  loadAppState();

  console.log("Creator Flow Academy initialized");
}

/**
 * Create sidebar overlay for mobile
 */
function createSidebarOverlay() {
  const overlay = document.createElement("div");
  overlay.className = "sidebar-overlay";
  overlay.id = "sidebar-overlay";
  overlay.addEventListener("click", closeSidebar);
  document.body.appendChild(overlay);
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
  // Window resize handler
  window.addEventListener("resize", handleResize);

  // Keyboard navigation
  document.addEventListener("keydown", handleKeyboardNavigation);

  // Close modals on escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllModals();
      closeNotifications();
    }
  });

  // Handle back button
  window.addEventListener("popstate", function (e) {
    if (e.state) {
      AppState.currentScreen = e.state.screen;
      AppState.currentSection = e.state.section;
      updateUI();
    }
  });
}

/**
 * Handle window resize
 */
function handleResize() {
  const isMobile = window.innerWidth <= 768;

  if (!isMobile && AppState.sidebarOpen) {
    // Auto-close sidebar on desktop
    const sidebar = document.getElementById("sidebar");
    if (sidebar) {
      sidebar.classList.remove("active");
      AppState.sidebarOpen = false;
      updateSidebarOverlay();
    }
  }
}

/**
 * Handle keyboard navigation
 */
function handleKeyboardNavigation(e) {
  // Ctrl/Cmd + number keys for quick section navigation
  if ((e.ctrlKey || e.metaKey) && e.key >= "1" && e.key <= "6") {
    e.preventDefault();
    const sections = [
      "dashboard",
      "courses",
      "analytics",
      "community",
      "monetization",
      "messages",
    ];
    const sectionIndex = parseInt(e.key) - 1;
    if (sections[sectionIndex]) {
      showSection(sections[sectionIndex]);
    }
  }
}

/**
 * Load user data and update UI
 */
function loadUserData() {
  updateBalanceDisplay();
  updateStatsDisplay();
  updateUserInfo();
  updateActivitiesFeed();
  updateNotificationsList();
}

/**
 * Update balance display
 */
function updateBalanceDisplay() {
  const balanceAmount = document.querySelector(".balance-amount");
  if (balanceAmount) {
    balanceAmount.textContent = `$${AppState.user.balance.toLocaleString(
      "en-US",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;

    // Animate number counting
    animateNumber(balanceAmount, 0, AppState.user.balance, 1500);
  }
}

/**
 * Update stats display
 */
function updateStatsDisplay() {
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((element, index) => {
    const values = [AppState.user.students, 3789]; // Total students, monthly revenue
    if (values[index]) {
      element.textContent =
        values[index] >= 1000
          ? `${(values[index] / 1000).toFixed(1)}k`
          : values[index].toLocaleString();
    }
  });
}

/**
 * Update user info in sidebar
 */
function updateUserInfo() {
  const userNameElement = document.querySelector(".user-details #h3");
  const userUsernameElement = document.querySelector(".user-details #p");

  if (userNameElement) userNameElement.textContent = AppState.user.name;
  if (userUsernameElement)
    userUsernameElement.textContent = AppState.user.username;

  // Update stats in sidebar
  const sidebarStats = document.querySelectorAll(".user-stats .stat-number");
  if (sidebarStats.length >= 3) {
    sidebarStats[0].textContent = AppState.user.students;
    sidebarStats[1].textContent =
      AppState.user.following >= 1000
        ? `${(AppState.user.following / 1000).toFixed(1)}k`
        : AppState.user.following;
    sidebarStats[2].textContent = AppState.user.courses;
  }
}

/**
 * Screen Navigation Functions
 */
function showLogin() {
  switchScreen("login");
}

function skipWelcome() {
  switchScreen("dashboard");
}

function login() {
  // Simulate login process
  showLoadingState();

  setTimeout(() => {
    switchScreen("dashboard");
    hideLoadingState();
    showToast("Welcome back!", "success");
  }, 1500);
}

function signup() {
  // Simulate signup process
  showLoadingState();

  setTimeout(() => {
    switchScreen("dashboard");
    hideLoadingState();
    showToast("Account created successfully!", "success");
  }, 1500);
}

function logout() {
  if (confirm("Are you sure you want to logout?")) {
    // Clear user data
    localStorage.removeItem("educatorHubState");

    // Reset state
    AppState.currentScreen = "welcome";
    AppState.currentSection = "dashboard";

    switchScreen("welcome");
    showToast("Logged out successfully", "info");
  }
}

/**
 * Switch between screens
 */
function switchScreen(screenName) {
  // Hide all screens
  const screens = document.querySelectorAll(".screen");
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  // Show target screen
  const targetScreen = document.getElementById(`${screenName}-screen`);
  if (targetScreen) {
    targetScreen.classList.add("active");
    AppState.currentScreen = screenName;

    // Update browser history
    const state = { screen: screenName, section: AppState.currentSection };
    history.pushState(state, "", `#${screenName}`);

    // Close sidebar if open
    if (AppState.sidebarOpen) {
      closeSidebar();
    }

    // Save state
    saveAppState();
  }
}

/**
 * Section Navigation Functions
 */
function showSection(sectionName) {
  // Update menu active state
  const menuItems = document.querySelectorAll(".menu-item");
  menuItems.forEach((item) => {
    item.classList.remove("active");
    if (
      item.getAttribute("onclick") &&
      item.getAttribute("onclick").includes(sectionName)
    ) {
      item.classList.add("active");
    }
  });

  // Hide all sections
  const sections = document.querySelectorAll(".content-section");
  sections.forEach((section) => {
    section.classList.remove("active");
  });

  // Show target section
  const targetSection = document.getElementById(`${sectionName}-section`);
  if (targetSection) {
    targetSection.classList.add("active");
    AppState.currentSection = sectionName;

    // Update browser history
    const state = { screen: AppState.currentScreen, section: sectionName };
    history.replaceState(
      state,
      "",
      `#${AppState.currentScreen}/${sectionName}`
    );

    // Close sidebar on mobile
    if (window.innerWidth <= 768 && AppState.sidebarOpen) {
      closeSidebar();
    }

    // Initialize section-specific functionality
    initializeSection(sectionName);

    // Save state
    saveAppState();
  }
}

/**
 * Initialize section-specific functionality
 */
function initializeSection(sectionName) {
  switch (sectionName) {
    case "analytics":
      updateAnalyticsCharts();
      break;
    case "courses":
      updateCoursesGrid();
      break;
    case "community":
      updateActivityFeed();
      break;
    case "monetization":
      updatePaymentMethods();
      break;
    case "profile":
      updateProfileData();
      break;
  }
}

/**
 * Sidebar Functions
 */
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    AppState.sidebarOpen = !AppState.sidebarOpen;
    sidebar.classList.toggle("active", AppState.sidebarOpen);
    updateSidebarOverlay();
  }
}

function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.classList.remove("active");
    AppState.sidebarOpen = false;
    updateSidebarOverlay();
  }
}

function updateSidebarOverlay() {
  const overlay = document.getElementById("sidebar-overlay");
  if (overlay) {
    overlay.classList.toggle("active", AppState.sidebarOpen);
  }
}

/**
 * Modal Functions
 */
function showProfile() {
  showSection("profile");
}

function showEditProfile() {
  const modal = document.getElementById("edit-profile-modal");
  if (modal) {
    modal.classList.add("active");
    AppState.modals.editProfile = true;

    // Populate form with current user data
    populateEditForm();

    // Focus first input
    const firstInput = modal.querySelector("input");
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  }
}

function closeEditProfile() {
  const modal = document.getElementById("edit-profile-modal");
  if (modal) {
    modal.classList.remove("active");
    AppState.modals.editProfile = false;
  }
}

function saveProfile() {
  const modal = document.getElementById("edit-profile-modal");
  if (modal) {
    // Get form data
    const formData = new FormData();
    const inputs = modal.querySelectorAll("input, select");

    inputs.forEach((input) => {
      if (input.name) {
        formData.append(input.name, input.value);
      }
    });

    // Update user data
    const username = modal.querySelector('input[type="text"]').value;
    const email = modal.querySelector('input[type="email"]').value;
    const phone = modal.querySelector('input[type="tel"]').value;

    AppState.user.username = username;
    AppState.user.email = email;
    AppState.user.phone = phone;

    // Update UI
    updateUserInfo();

    // Close modal
    closeEditProfile();

    // Show success message
    showToast("Profile updated successfully!", "success");

    // Save to localStorage
    saveAppState();
  }
}

function populateEditForm() {
  const modal = document.getElementById("edit-profile-modal");
  if (modal) {
    const inputs = modal.querySelectorAll("input");
    const selects = modal.querySelectorAll("select");

    inputs.forEach((input) => {
      switch (input.type) {
        case "text":
          input.value = AppState.user.username;
          break;
        case "email":
          input.value = AppState.user.email;
          break;
        case "tel":
          input.value = AppState.user.phone;
          break;
      }
    });

    selects.forEach((select) => {
      if (select.querySelector("option[selected]")) {
        select.value = AppState.user.country || "Germany";
      }
    });
  }
}

function showUploadModal() {
  const modal = document.getElementById("upload-modal");
  if (modal) {
    modal.classList.add("active");
    AppState.modals.uploadCourse = true;

    // Focus first input
    const firstInput = modal.querySelector("input");
    if (firstInput) {
      setTimeout(() => firstInput.focus(), 100);
    }
  }
}

function closeUploadModal() {
  const modal = document.getElementById("upload-modal");
  if (modal) {
    modal.classList.remove("active");
    AppState.modals.uploadCourse = false;

    // Reset form
    const form = modal.querySelector("form, .upload-form");
    if (form && typeof form.reset === "function") {
      form.reset();
    }
  }
}

function showPaymentModal() {
  // Implementation for payment method modal
  showToast("Payment method feature coming soon!", "info");
}

function closeAllModals() {
  Object.keys(AppState.modals).forEach((modalKey) => {
    const modalElement = document.getElementById(
      `${modalKey.replace(/([A-Z])/g, "-$1").toLowerCase()}-modal`
    );
    if (modalElement) {
      modalElement.classList.remove("active");
      AppState.modals[modalKey] = false;
    }
  });
}

/**
 * Notifications Functions
 */
function showNotifications() {
  const panel = document.querySelector(".notifications-panel");
  if (panel) {
    AppState.notificationsOpen = !AppState.notificationsOpen;
    panel.classList.toggle("active", AppState.notificationsOpen);

    if (AppState.notificationsOpen) {
      // Mark notifications as read after viewing
      setTimeout(() => {
        markNotificationsAsRead();
      }, 2000);
    }
  }
}

function closeNotifications() {
  const panel = document.querySelector(".notifications-panel");
  if (panel) {
    panel.classList.remove("active");
    AppState.notificationsOpen = false;
  }
}

function markNotificationsAsRead() {
  AppState.notifications.forEach((notification) => {
    notification.unread = false;
  });

  // Update notification badge
  const badge = document.querySelector(".notification-badge");
  if (badge) {
    badge.style.display = "none";
  }

  // Update notifications list
  updateNotificationsList();
}

function updateNotificationsList() {
  const notificationsList = document.querySelector(".notifications-list");
  if (notificationsList) {
    notificationsList.innerHTML = "";

    AppState.notifications.forEach((notification) => {
      const item = createNotificationItem(notification);
      notificationsList.appendChild(item);
    });
  }
}

function createNotificationItem(notification) {
  const item = document.createElement("div");
  item.className = `notification-item ${notification.unread ? "unread" : ""}`;

  item.innerHTML = `
        <div class="notification-icon">
            <i class="${notification.icon}"></i>
        </div>
        <div class="notification-content">
            <p>${notification.content}</p>
            <span>${notification.time}</span>
        </div>
    `;

  // Add click handler
  item.addEventListener("click", function () {
    // Handle notification click
    notification.unread = false;
    item.classList.remove("unread");
  });

  return item;
}

/**
 * Utility Functions
 */
function showLoadingState() {
  // Add loading class to body or show loading indicator
  document.body.classList.add("loading");
}

function hideLoadingState() {
  // Remove loading class from body
  document.body.classList.remove("loading");
}

function showToast(message, type = "info") {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-${getToastIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

  // Add to DOM
  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => toast.classList.add("show"), 100);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

function getToastIcon(type) {
  const icons = {
    success: "check-circle",
    error: "exclamation-circle",
    warning: "exclamation-triangle",
    info: "info-circle",
  };
  return icons[type] || icons.info;
}

function animateNumber(element, start, end, duration) {
  const startTime = performance.now();
  const range = end - start;

  function updateNumber(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function
    const easeOutCubic = 1 - Math.pow(1 - progress, 3);
    const current = start + range * easeOutCubic;

    element.textContent = `$${current.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    }
  }

  requestAnimationFrame(updateNumber);
}

/**
 * Local Storage Functions
 */
function saveAppState() {
  try {
    const stateToSave = {
      currentScreen: AppState.currentScreen,
      currentSection: AppState.currentSection,
      user: AppState.user,
      courses: AppState.courses,
      activities: AppState.activities,
      notifications: AppState.notifications,
    };
    localStorage.setItem("educatorHubState", JSON.stringify(stateToSave));
  } catch (error) {
    console.error("Failed to save app state:", error);
  }
}

function loadAppState() {
  try {
    const savedState = localStorage.getItem("educatorHubState");
    if (savedState) {
      const parsedState = JSON.parse(savedState);

      // Merge saved state with current state
      Object.assign(AppState, parsedState);

      // Update UI based on saved state
      if (AppState.currentScreen !== "welcome") {
        switchScreen(AppState.currentScreen);
      }
      if (AppState.currentSection !== "dashboard") {
        showSection(AppState.currentSection);
      }
    }
  } catch (error) {
    console.error("Failed to load app state:", error);
  }
}

/**
 * Update activities feed
 */
function updateActivitiesFeed() {
  const feedContainer = document.querySelector("#feed-tab .activity-feed");
  if (feedContainer) {
    feedContainer.innerHTML = "";

    AppState.activities.forEach((activity) => {
      const item = createActivityItem(activity);
      feedContainer.appendChild(item);
    });
  }
}

function createActivityItem(activity) {
  const item = document.createElement("div");
  item.className = "activity-item";

  let contentHTML = "";
  if (activity.type === "media") {
    contentHTML = `
            <div class="activity-content">
                <div class="activity-images">
                    <div class="activity-image"></div>
                    <div class="activity-image"></div>
                    <div class="activity-image"></div>
                </div>
            </div>
        `;
  } else if (activity.content) {
    contentHTML = `
            <div class="activity-content">
                <p>${activity.content}</p>
            </div>
        `;
  }

  item.innerHTML = `
        <div class="activity-header">
            <div class="user-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="activity-info">
                <h4>${activity.user}</h4>
                <span>${activity.action}</span>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
        ${contentHTML}
    `;

  return item;
}

/**
 * Update activity feed (alias for updateActivitiesFeed)
 */
function updateActivityFeed() {
  updateActivitiesFeed();
}

/**
 * Community tab switching
 */
function showCommunityTab(tabName) {
  // Update tab buttons
  const tabButtons = document.querySelectorAll(".community-tabs .tab-btn");
  tabButtons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.getAttribute("onclick").includes(tabName)) {
      btn.classList.add("active");
    }
  });

  // Show/hide tab content
  const tabs = document.querySelectorAll(".community-tab");
  tabs.forEach((tab) => {
    tab.classList.remove("active");
  });

  const targetTab = document.getElementById(`${tabName}-tab`);
  if (targetTab) {
    targetTab.classList.add("active");
  }
}

// Export functions for global access
window.showLogin = showLogin;
window.skipWelcome = skipWelcome;
window.login = login;
window.signup = signup;
window.logout = logout;
window.showSection = showSection;
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;
window.showProfile = showProfile;
window.showEditProfile = showEditProfile;
window.closeEditProfile = closeEditProfile;
window.saveProfile = saveProfile;
window.showUploadModal = showUploadModal;
window.closeUploadModal = closeUploadModal;
window.showPaymentModal = showPaymentModal;
window.showNotifications = showNotifications;
window.closeNotifications = closeNotifications;
window.showCommunityTab = showCommunityTab;

console.log("Creator Flow Academy main.js loaded");