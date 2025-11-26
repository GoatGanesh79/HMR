// Utility Functions for Financial Planning App

const Utils = {
    // Phone number validation (Indian format)
    validatePhone: function(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return /^[6-9]\d{9}$/.test(cleaned);
    },

    // Format phone number for display
    formatPhone: function(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 10) {
            return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
        }
        return phone;
    },

    // Format currency (Indian Rupees)
    formatCurrency: function(amount, showSymbol = true) {
        if (amount === null || amount === undefined || isNaN(amount)) {
            return showSymbol ? '₹0' : '0';
        }
        
        const num = parseFloat(amount);
        const formatted = num.toLocaleString('en-IN', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        return showSymbol ? `₹${formatted}` : formatted;
    },

    // Parse currency input to number
    parseCurrency: function(value) {
        if (!value) return 0;
        return parseFloat(value.toString().replace(/[₹,\s]/g, '')) || 0;
    },

    // Format number with commas
    formatNumber: function(num) {
        if (num === null || num === undefined || isNaN(num)) return '0';
        return parseFloat(num).toLocaleString('en-IN');
    },

    // Format date
    formatDate: function(date = new Date()) {
        const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
        return date.toLocaleDateString('en-IN', options);
    },

    // Format date with time
    formatDateTime: function(date = new Date()) {
        const options = { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        };
        return date.toLocaleString('en-IN', options);
    },

    // Generate random OTP
    generateOTP: function(length = 6) {
        let otp = '';
        for (let i = 0; i < length; i++) {
            otp += Math.floor(Math.random() * 10);
        }
        return otp;
    },

    // Generate session token
    generateToken: function() {
        return Math.random().toString(36).substr(2) + Date.now().toString(36);
    },

    // Deep clone object
    deepClone: function(obj) {
        return JSON.parse(JSON.stringify(obj));
    },

    // Merge objects
    merge: function(target, source) {
        return Object.assign({}, target, source);
    },

    // Validate email
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Debounce function
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Show toast notification
    showToast: function(message, type = 'info') {
        // Create toast element
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            border-radius: 0.5rem;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            font-weight: 600;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    },

    // Calculate percentage
    calculatePercentage: function(value, total) {
        if (!total || total === 0) return 0;
        return ((value / total) * 100).toFixed(2);
    },

    // Get query parameter
    getQueryParam: function(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    },

    // Scroll to top
    scrollToTop: function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    // Validate required fields
    validateRequired: function(formId) {
        const form = document.getElementById(formId);
        if (!form) return false;
        
        const requiredInputs = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                input.style.borderColor = 'transparent';
            }
        });
        
        return isValid;
    },

    // Currency input handler
    handleCurrencyInput: function(event) {
        let value = event.target.value.replace(/[^\d]/g, '');
        if (value) {
            value = parseInt(value, 10);
            event.target.value = value.toLocaleString('en-IN');
        }
    }
};

// Add styles for toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
