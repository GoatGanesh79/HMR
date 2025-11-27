// Authentication Module for Financial Planning App

const Auth = {
    // Initialize authentication
    init: function () {
        this.setupEventListeners();
    },

    // Setup event listeners for auth forms
    setupEventListeners: function () {
        // Registration form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegistration();
            });
        }

        // OTP form
        const otpForm = document.getElementById('otp-form');
        if (otpForm) {
            otpForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleOTPVerification();
            });
        }

        // Resend OTP button
        const resendBtn = document.getElementById('resend-otp');
        if (resendBtn) {
            resendBtn.addEventListener('click', () => {
                this.resendOTP();
            });
        }

        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }

        // OTP input auto-focus
        const otpInput = document.getElementById('otp-input');
        if (otpInput) {
            otpInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
            });
        }

        // Phone input formatting
        const phoneInputs = document.querySelectorAll('input[type="tel"]');
        phoneInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').slice(0, 10);
            });
        });
    },

    // Handle registration
    handleRegistration: function () {
        const name = document.getElementById('register-name').value.trim();
        const phone = document.getElementById('register-phone').value.trim();

        // Validate inputs
        if (!name || name.length < 3) {
            Utils.showToast('Please enter a valid name (min 3 characters)', 'error');
            return;
        }

        if (!Utils.validatePhone(phone)) {
            Utils.showToast('Please enter a valid 10-digit phone number', 'error');
            return;
        }

        // Check if user already exists
        if (Storage.userExists(phone)) {
            Utils.showToast('Phone number already registered. Please login.', 'error');
            setTimeout(() => {
                window.location.hash = '#login';
            }, 1500);
            return;
        }

        // Save user data
        Storage.saveUser({ name, phone });

        // Generate and save OTP
        const otp = Utils.generateOTP();
        Storage.saveOTP(phone, otp);

        // Store phone temporarily for OTP page
        sessionStorage.setItem('pending_phone', phone);
        sessionStorage.setItem('pending_name', name);

        Utils.showToast('Registration successful! OTP sent.', 'success');

        // Redirect to OTP page
        setTimeout(() => {
            window.location.hash = '#otp';
        }, 500);
    },

    // Handle OTP verification
    handleOTPVerification: function () {
        const enteredOTP = document.getElementById('otp-input').value.trim();
        const phone = sessionStorage.getItem('pending_phone');

        if (!phone) {
            Utils.showToast('Session expired. Please register again.', 'error');
            window.location.hash = '#register';
            return;
        }

        if (!enteredOTP || enteredOTP.length !== 6) {
            Utils.showToast('Please enter a valid 6-digit OTP', 'error');
            return;
        }

        // Verify OTP
        const storedOTP = Storage.getOTP(phone);

        if (!storedOTP) {
            Utils.showToast('OTP expired. Please request a new one.', 'error');
            return;
        }

        if (enteredOTP !== storedOTP) {
            Utils.showToast('Invalid OTP. Please try again.', 'error');
            return;
        }

        // OTP verified successfully
        const name = sessionStorage.getItem('pending_name');

        // Create session
        const session = {
            token: Utils.generateToken(),
            phone: phone,
            name: name,
            loginTime: Date.now()
        };

        Storage.saveSession(session);

        // Restore user data if available (but NEVER delete existing data during login!)
        const dataRestored = Storage.loadUserData(phone);

        // Always ensure profile is saved/updated
        Storage.saveProfile({ name, phone });

        if (dataRestored) {
            console.log('Restored user data from backup for:', phone);
        } else {
            console.log('No backup data found for:', phone, '- keeping current workspace');
        }

        Storage.clearOTP();

        // Clear temporary session storage
        sessionStorage.removeItem('pending_phone');
        sessionStorage.removeItem('pending_name');

        Utils.showToast('Login successful! Welcome to My FinPlan.', 'success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.hash = '#budget';
            window.location.reload(); // Reload to update UI
        }, 1000);
    },

    // Handle login
    handleLogin: function () {
        const phone = document.getElementById('login-phone').value.trim();

        // Validate phone
        if (!Utils.validatePhone(phone)) {
            Utils.showToast('Please enter a valid 10-digit phone number', 'error');
            return;
        }

        // Check if user exists
        if (!Storage.userExists(phone)) {
            Utils.showToast('Phone number not registered. Please register first.', 'error');
            setTimeout(() => {
                window.location.hash = '#register';
            }, 1500);
            return;
        }

        // Generate and save OTP
        const otp = Utils.generateOTP();
        Storage.saveOTP(phone, otp);

        // Get user data
        const user = Storage.getUser(phone);
        sessionStorage.setItem('pending_phone', phone);
        sessionStorage.setItem('pending_name', user.name);

        Utils.showToast('OTP sent successfully!', 'success');

        // Redirect to OTP page
        setTimeout(() => {
            window.location.hash = '#otp';
        }, 500);
    },

    // Resend OTP
    resendOTP: function () {
        const phone = sessionStorage.getItem('pending_phone');

        if (!phone) {
            Utils.showToast('Session expired. Please try again.', 'error');
            window.location.hash = '#login';
            return;
        }

        // Generate new OTP
        const otp = Utils.generateOTP();
        Storage.saveOTP(phone, otp);

        // Update displayed OTP
        const otpDisplay = document.getElementById('generated-otp');
        if (otpDisplay) {
            otpDisplay.textContent = otp;
        }

        Utils.showToast('New OTP sent successfully!', 'success');
    },

    // Logout
    logout: function () {
        try {
            // Backup current user data before logout
            const user = Storage.getCurrentUser();
            if (user && user.phone) {
                Storage.saveUserData(user.phone);
            }

            Storage.clearActiveData(); // Clear active view
            Storage.clearSession();
            Utils.showToast('Logged out successfully', 'success');
            setTimeout(() => {
                window.location.hash = '#login';
                window.location.reload();
            }, 500);
        } catch (error) {
            console.error('Logout error:', error);
            // Force logout even if backup fails
            Storage.clearSession();
            window.location.hash = '#login';
            window.location.reload();
        }
    },

    // Check if user is authenticated
    isAuthenticated: function () {
        return Storage.isLoggedIn();
    },

    // Get current user
    getCurrentUser: function () {
        return Storage.getSession();
    },

    // Update OTP display on OTP page
    updateOTPDisplay: function () {
        const phone = sessionStorage.getItem('pending_phone');
        if (!phone) return;

        const phoneDisplay = document.getElementById('otp-phone-display');
        if (phoneDisplay) {
            phoneDisplay.textContent = Utils.formatPhone(phone);
        }

        const otp = Storage.getOTP(phone);
        if (otp) {
            const otpDisplay = document.getElementById('generated-otp');
            if (otpDisplay) {
                otpDisplay.textContent = otp;
            }
        }
    }
};
