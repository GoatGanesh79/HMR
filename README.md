# 🏦 HMR Financial Planning Application

A comprehensive personal financial planning web application for managing **Health, Money, and Relationships**.

## 🚀 Version: 1.5.0 (Production Ready)

**Release Date**: November 27, 2025  
**Status**: ✅ **Ready for Production Deployment**

## 🌐 Live Demo

**Demo URL**: *(Update after deployment)*  
**Test Credentials**:
- Phone: `9999999999`
- OTP: `123456`

## Features

### 1. **Budget Planning**
- Track monthly income from multiple sources
- Categorize and monitor expenses
- Calculate savings rate
- Auto-save functionality

### 2. **Net Worth Tracking**
- Financial Assets (Equity, Debt, Gold, Real Estate, etc.)
- Physical Assets
- Liabilities tracking
- Automated net worth calculation
- Asset allocation visualization

### 3. **Financial Goals Planning**
- Set short-term and long-term goals
- Bidirectional asset allocation (percentage ↔ amount)
- Future value calculation with inflation
- Monthly SIP requirement for balance achievement
- Insurance inclusion flags for goals

### 4. **Insurance Planning**
- Comprehensive life insurance corpus calculation
- Expense replacement methodology
- Loan provision calculation
- Goal provision for family protection
- Asset deduction for net insurance requirement
- Coverage gap analysis

### 5. **Retirement Planning**
- Future value of current savings
- Inflation-adjusted retirement expenses
- Corpus requirement calculation
- Monthly investment needed calculation
- Pre and post-retirement return rates
- Comprehensive Excel-based model

### 6. **Financial Summary Dashboard**
- Complete financial overview
- Net worth breakdown
- Insurance recommendation with detailed provisions
- Goal planning analysis with balance SIP
- Retirement planning summary
- FIRE (Financial Independence, Retire Early) analysis
- AI-generated financial health insights
- Print and PDF export capabilities

## Technology Stack

- **Frontend**: HTML5, CSS3 (with CSS Variables), Vanilla JavaScript
- **Data Storage**: LocalStorage (client-side)
- **Charts**: Chart.js
- **Architecture**: Modular JavaScript with Page-based routing

## File Structure

```
HMR_project/
├── index.html              # Main application file
├── app.js                  # Application initialization and routing
├── styles.css              # Global styles and design system
├── js/
│   ├── auth.js            # Authentication module
│   ├── storage.js         # LocalStorage management
│   ├── utils.js           # Utility functions
│   ├── calculator.js      # Financial calculations
│   ├── charts.js          # Chart rendering
│   └── pages/
│       ├── budget.js      # Budget planning page
│       ├── networth.js    # Net worth tracking page
│       ├── goals.js       # Financial goals page
│       ├── insurance.js   # Insurance planning page
│       ├── retirement.js  # Retirement planning page
│       └── summary.js     # Summary dashboard page
└── .gitignore             # Git ignore rules
```

## 🎯 Key Updates

### v1.5.0 (November 27, 2025) - Production Ready Release

#### 🔒 Data Protection (Critical)
- **Auto-backup system**: Automatic data backup every 2 minutes
- **Emergency backup**: Saves data before page close/refresh
- **Multi-user isolation**: Each user's data stored separately
- **Export tool**: Manual backup to markdown files
- **Fixed data loss bug**: Removed dangerous `clearActiveData()` during login

#### 🎨 UI/UX Enhancements
- **Light blue theme**: Professional, accessible color scheme
- **Progress indicators**: Emoji icons with labels (💰 🏛️ 🎯 🛡️ 🏖️)
- **Clickable navigation**: Click progress steps to jump between pages
- **Longer progress lines**: 100px connecting lines for better visibility
- **Input visibility**: White backgrounds for better text contrast

#### ✅ Bug Fixes
- Fixed logout functionality
- Fixed retirement page structure
- Fixed input field visibility (accessibility)
- Fixed summary page navigation



### Summary Page Enhancements
1. **Goals Section**: Fixed SIP calculation to use balance (required - allocated) instead of full amount
2. **Insurance Section**: Added comprehensive breakdown showing:
   - Household expense provision (PV calculation)
   - Loan provision
   - Goal provision (only for goals marked for insurance)
   - Net insurance required after asset deduction
   - Coverage gap matching insurance page
3. **Retirement Section**: NEW - Complete retirement planning overview
   - Current and future value of savings
   - Corpus required at retirement
   - Balance to achieve
   - Monthly investment needed

### Insurance Calculation Fix
- Fixed goal import to use `amountRequired` (full goal amount) instead of `allocatedAmount`
- Ensures proper family protection coverage

### Accurate Calculations
- All summary calculations now match their respective source pages
- Insurance coverage gap correctly calculated
- SIP requirements show only what's needed for the balance

## Usage

1. Open `index.html` in a modern web browser
2. Create an account (demo authentication)
3. Navigate through pages using the navigation bar
4. Complete each section:
   - Budget (Income & Expenses)
   - Net Worth (Assets & Liabilities)
   - Goals (Financial objectives)
   - Insurance (Life coverage)
   - Retirement (Corpus planning)
5. View comprehensive summary on the Summary page

## Data Persistence

All data is stored locally in the browser's LocalStorage. Data persists between sessions unless cleared manually.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Edge
- Safari

## Future Enhancements

- Database integration for cloud storage
- Multi-user support
- Tax planning module
- Investment portfolio tracking
- Goal progress monitoring
- Mobile responsive design improvements

## License

Private/Proprietary - HMR Financial Planning Application

## Version History

### v1.0.0 (2025-11-26)
- Complete functional application
- All core modules working
- Comprehensive summary page
- Accurate financial calculations
- Insurance and retirement planning integrated

---

**Developed with care for comprehensive financial planning**
