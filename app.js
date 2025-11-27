// Main Application - Router & Controller

const App = {
    // Current page
    currentPage: null,

    // Initialize application
    init: function () {
        // Check if page is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.start());
        } else {
            this.start();
        }
    },

    // Start application
    start: function () {
        console.log('My FinPlan - Starting application...');

        // Initialize authentication
        Auth.init();

        // Setup routing
        this.setupRouting();

        // Always start at budget page on load/refresh (if authenticated)
        if (Auth.isAuthenticated()) {
            window.location.hash = '#budget';
        }

        // Initial route
        this.handleRoute();

        // CRITICAL: Setup auto-backup to prevent data loss
        this.setupDataProtection();

        // Hide loading screen
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 500);
    },

    // Setup data protection mechanisms
    setupDataProtection: function () {
        if (!Auth.isAuthenticated()) return;

        const user = Auth.getCurrentUser();
        if (!user || !user.phone) return;

        // Auto-backup every 2 minutes
        setInterval(() => {
            if (Auth.isAuthenticated()) {
                const currentUser = Auth.getCurrentUser();
                if (currentUser && currentUser.phone) {
                    Storage.saveUserData(currentUser.phone);
                    console.log('Auto-backup completed for:', currentUser.phone);
                }
            }
        }, 120000); // 2 minutes

        // Backup before page unload (close/refresh)
        window.addEventListener('beforeunload', () => {
            if (Auth.isAuthenticated()) {
                const currentUser = Auth.getCurrentUser();
                if (currentUser && currentUser.phone) {
                    Storage.saveUserData(currentUser.phone);
                    console.log('Emergency backup before unload');
                }
            }
        });

        // Backup when tab loses focus (user switches tabs)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && Auth.isAuthenticated()) {
                const currentUser = Auth.getCurrentUser();
                if (currentUser && currentUser.phone) {
                    Storage.saveUserData(currentUser.phone);
                    console.log('Backup on visibility change');
                }
            }
        });
    },

    // Setup routing
    setupRouting: function () {
        // Listen to hash changes
        window.addEventListener('hashchange', () => {
            this.handleRoute();
        });

        // Listen to back button
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });
    },

    // Handle routing
    handleRoute: function () {
        const hash = window.location.hash.slice(1) || this.getDefaultRoute();
        console.log('Routing to:', hash);

        // Hide all pages
        this.hideAllPages();

        // Check authentication for protected routes
        const protectedRoutes = ['budget', 'goals', 'insurance', 'retirement', 'networth', 'summary'];
        if (protectedRoutes.includes(hash) && !Auth.isAuthenticated()) {
            console.log('Not authenticated, redirecting to login');
            window.location.hash = '#login';
            return;
        }

        // Show/hide header based on route
        this.toggleHeader(hash);

        // Route to page
        switch (hash) {
            case 'register':
                this.showPage('page-register');
                break;
            case 'otp':
                this.showPage('page-otp');
                Auth.updateOTPDisplay();
                break;
            case 'login':
                this.showPage('page-login');
                break;
            case 'budget':
                this.showPage('page-budget');
                BudgetPage.render();
                this.updateUserInfo();
                break;
            case 'goals':
                this.showPage('page-goals');
                GoalsPage.render();
                this.updateUserInfo();
                break;
            case 'insurance':
                this.showPage('page-insurance');
                InsurancePage.render();
                this.updateUserInfo();
                break;
            case 'retirement':
                this.showPage('page-retirement');
                RetirementPage.render();
                this.updateUserInfo();
                break;
            case 'networth':
                this.showPage('page-networth');
                NetworthPage.render();
                this.updateUserInfo();
                break;
            case 'summary':
                this.showPage('page-summary');
                SummaryPage.render();
                this.updateUserInfo();
                break;
            default:
                window.location.hash = '#' + this.getDefaultRoute();
        }

        // Scroll to top
        Utils.scrollToTop();

        this.currentPage = hash;
    },

    // Get default route based on authentication
    getDefaultRoute: function () {
        if (Auth.isAuthenticated()) {
            return 'budget';
        }
        return 'register';
    },

    // Hide all pages
    hideAllPages: function () {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.style.display = 'none';
        });
    },

    // Show specific page
    showPage: function (pageId) {
        const page = document.getElementById(pageId);
        if (page) {
            page.style.display = 'block';
        }
    },

    // Toggle header visibility
    toggleHeader: function (route) {
        const header = document.getElementById('app-header');
        const authRoutes = ['register', 'otp', 'login'];

        if (header) {
            if (authRoutes.includes(route)) {
                header.style.display = 'none';
            } else if (Auth.isAuthenticated()) {
                header.style.display = 'block';
            }
        }
    },

    // Update user info in header
    updateUserInfo: function () {
        const user = Auth.getCurrentUser();
        if (user) {
            const userPhoneElement = document.getElementById('user-phone');
            if (userPhoneElement) {
                userPhoneElement.textContent = Utils.formatPhone(user.phone);
            }
        }
    }
};

// Initialize app when script loads
App.init();
