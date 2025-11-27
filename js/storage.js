// LocalStorage Management for Financial Planning App

const Storage = {
    // Keys
    KEYS: {
        USER_SESSION: 'finplan_session',
        USER_PROFILE: 'finplan_profile',
        BUDGET_DATA: 'finplan_budget',
        GOALS_DATA: 'finplan_goals',
        INSURANCE_DATA: 'finplan_insurance',
        RETIREMENT_DATA: 'finplan_retirement',
        NETWORTH_DATA: 'finplan_networth',
        SUMMARY_DATA: 'finplan_summary',
        OTP_STORE: 'finplan_otp',
        REGISTERED_USERS: 'finplan_users'
    },

    // Save to localStorage
    save: function (key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Storage save error:', error);
            return false;
        }
    },

    // Load from localStorage
    load: function (key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Storage load error:', error);
            return null;
        }
    },

    // Remove from localStorage
    remove: function (key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    },

    // Clear all app data
    clearAll: function () {
        Object.values(this.KEYS).forEach(key => {
            this.remove(key);
        });
    },

    // Session Management
    saveSession: function (sessionData) {
        return this.save(this.KEYS.USER_SESSION, sessionData);
    },

    getSession: function () {
        return this.load(this.KEYS.USER_SESSION);
    },

    clearSession: function () {
        return this.remove(this.KEYS.USER_SESSION);
    },

    isLoggedIn: function () {
        const session = this.getSession();
        return session && session.token && session.phone;
    },

    // User Profile
    saveProfile: function (profile) {
        return this.save(this.KEYS.USER_PROFILE, profile);
    },

    getProfile: function () {
        return this.load(this.KEYS.USER_PROFILE);
    },

    // Budget Data
    saveBudget: function (budgetData) {
        return this.save(this.KEYS.BUDGET_DATA, budgetData);
    },

    getBudget: function () {
        return this.load(this.KEYS.BUDGET_DATA) || {
            salaryIncome: 0,
            businessIncome: 0,
            rentalIncome: 0,
            interestDividends: 0,
            rentEMI: 0,
            foodGroceries: 0,
            transport: 0,
            utilities: 0,
            medical: 0,
            education: 0,
            entertainment: 0,
            other: 0
        };
    },

    // Goals Data
    saveGoals: function (goalsData) {
        return this.save(this.KEYS.GOALS_DATA, goalsData);
    },

    getGoals: function () {
        const defaultData = {
            goals: [
                { name: 'Emergency Fund', value: 0, years: 1, includeInInsurance: false },
                { name: 'Home Purchase', value: 0, years: 5, includeInInsurance: false },
                { name: 'Vehicle Purchase', value: 0, years: 3, includeInInsurance: false }
            ],
            totalGoalsValue: 0
        };

        const data = this.load(this.KEYS.GOALS_DATA);
        return data ? { ...defaultData, ...data } : defaultData;
    },

    // Insurance Data
    saveInsurance: function (insuranceData) {
        return this.save(this.KEYS.INSURANCE_DATA, insuranceData);
    },

    getInsurance: function () {
        const defaultData = {
            // Personal Information
            currentAge: 0,
            spouseAge: 0,
            lifeExpectancy: 80,
            yearsToProtect: 0,

            // Income & Expenses
            selfIncome: 0,
            selfExpensePortion: 8,
            householdExpenseExcludeSelf: 0,

            // Financial Goals - Dynamic Array
            goals: [
                { name: 'Children Education', value: 0 },
                { name: 'Marriage', value: 0 }
            ],
            totalGoalValue: 0,

            // Existing Assets - Dynamic Array
            assets: [
                { name: 'Savings & Investments', value: 0 }
            ],
            totalAssetValue: 0,

            // Liabilities
            outstandingLoans: 0,

            // Return Assumptions
            expectedReturn: 9.0,
            inflationRate: 7.0,
            inflationAdjustedReturn: 0,

            // Current Coverage
            currentLifeCover: 0,
            currentHealthCover: 0,

            // Legacy for compatibility
            dependents: 0,
            liabilities: 0
        };

        const data = this.load(this.KEYS.INSURANCE_DATA);
        return data ? { ...defaultData, ...data } : defaultData;
    },

    // Retirement Data
    saveRetirement: function (retirementData) {
        return this.save(this.KEYS.RETIREMENT_DATA, retirementData);
    },

    getRetirement: function () {
        return this.load(this.KEYS.RETIREMENT_DATA) || {
            currentAge: 30,
            retirementAge: 60,
            lifeExpectancy: 85,
            currentSavings: 0,
            monthlyContribution: 0,
            preRetirementReturn: 12,
            postRetirementReturn: 8,
            postRetirementInflation: 6,
            expectedInflation: 6,  // Legacy - kept for compatibility
            expectedReturn: 12     // Legacy - kept for compatibility
        };
    },

    // Net Worth Data
    saveNetworth: function (networthData) {
        return this.save(this.KEYS.NETWORTH_DATA, networthData);
    },

    getNetworth: function () {
        return this.load(this.KEYS.NETWORTH_DATA) || {
            financialAssets: [],
            physicalAssets: [],
            liabilities: []
        };
    },

    // Summary Data
    saveSummary: function (summaryData) {
        return this.save(this.KEYS.SUMMARY_DATA, summaryData);
    },

    getSummary: function () {
        return this.load(this.KEYS.SUMMARY_DATA);
    },


    // OTP Management
    saveOTP: function (phone, otp) {
        const otpData = {
            phone: phone,
            otp: otp,
            timestamp: Date.now(),
            expiresIn: 5 * 60 * 1000
        };
        return this.save(this.KEYS.OTP_STORE, otpData);
    },

    getOTP: function (phone) {
        const otpData = this.load(this.KEYS.OTP_STORE);
        if (!otpData || otpData.phone !== phone) {
            return null;
        }

        const now = Date.now();
        if (now - otpData.timestamp > otpData.expiresIn) {
            this.remove(this.KEYS.OTP_STORE);
            return null;
        }

        return otpData.otp;
    },

    clearOTP: function () {
        return this.remove(this.KEYS.OTP_STORE);
    },

    // User Registration Database (Mock)
    saveUser: function (userData) {
        const users = this.load(this.KEYS.REGISTERED_USERS) || {};
        users[userData.phone] = {
            name: userData.name,
            phone: userData.phone,
            registeredAt: Date.now()
        };
        return this.save(this.KEYS.REGISTERED_USERS, users);
    },

    getUser: function (phone) {
        const users = this.load(this.KEYS.REGISTERED_USERS) || {};
        return users[phone] || null;
    },

    userExists: function (phone) {
        return this.getUser(phone) !== null;
    },

    // User Data Management - Multi-user support
    saveUserData: function (phone) {
        if (!phone) return false;
        const userData = {
            budget: this.load(this.KEYS.BUDGET_DATA),
            goals: this.load(this.KEYS.GOALS_DATA),
            insurance: this.load(this.KEYS.INSURANCE_DATA),
            retirement: this.load(this.KEYS.RETIREMENT_DATA),
            networth: this.load(this.KEYS.NETWORTH_DATA),
            summary: this.load(this.KEYS.SUMMARY_DATA),
            profile: this.load(this.KEYS.USER_PROFILE)
        };
        return this.save('finplan_user_' + phone, userData);
    },

    loadUserData: function (phone) {
        if (!phone) return false;
        const userData = this.load('finplan_user_' + phone);
        if (userData) {
            // Restore all data
            if (userData.budget) this.save(this.KEYS.BUDGET_DATA, userData.budget);
            if (userData.goals) this.save(this.KEYS.GOALS_DATA, userData.goals);
            if (userData.insurance) this.save(this.KEYS.INSURANCE_DATA, userData.insurance);
            if (userData.retirement) this.save(this.KEYS.RETIREMENT_DATA, userData.retirement);
            if (userData.networth) this.save(this.KEYS.NETWORTH_DATA, userData.networth);
            if (userData.summary) this.save(this.KEYS.SUMMARY_DATA, userData.summary);
            if (userData.profile) this.save(this.KEYS.USER_PROFILE, userData.profile);
            return true;
        }
        return false;
    },

    clearActiveData: function () {
        this.remove(this.KEYS.BUDGET_DATA);
        this.remove(this.KEYS.GOALS_DATA);
        this.remove(this.KEYS.INSURANCE_DATA);
        this.remove(this.KEYS.RETIREMENT_DATA);
        this.remove(this.KEYS.NETWORTH_DATA);
        this.remove(this.KEYS.SUMMARY_DATA);
        this.remove(this.KEYS.USER_PROFILE);
    },

    // Export all data
    exportData: function () {
        const allData = {};
        Object.entries(this.KEYS).forEach(([key, storageKey]) => {
            allData[key] = this.load(storageKey);
        });
        return allData;
    },

    // Import data
    importData: function (data) {
        Object.entries(data).forEach(([key, value]) => {
            if (this.KEYS[key]) {
                this.save(this.KEYS[key], value);
            }
        });
    }
};
