// Budget Page - Income & Expenses

const BudgetPage = {
    // Initialize budget page
    render: function () {
        const container = document.getElementById('page-budget');
        if (!container) return;

        const budgetData = Storage.getBudget();

        container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>💰 Budget Planning</h2>
                    <p>Track your monthly income and expenses</p>
                </div>

                <div class="progress-indicator">
                    <div class="progress-step active" data-label="Budget" onclick="window.location.hash='#budget'" title="Budget">💰</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Net Worth" onclick="window.location.hash='#networth'" title="Net Worth">🏛️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Goals" onclick="window.location.hash='#goals'" title="Goals">🎯</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Insurance" onclick="window.location.hash='#insurance'" title="Insurance">🛡️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Retirement" onclick="window.location.hash='#retirement'" title="Retirement">🏖️</div>
                </div>

                <form id="budget-form">
                    <!-- Income Section -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📈 Monthly Income</h3>
                            <p>Enter all sources of your monthly income</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="salary-income">Salary Income *</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="salary-income" 
                                       class="with-prefix" 
                                       placeholder="0" 
                                       value="${budgetData.salaryIncome || ''}"
                                       required>
                            </div>
                            
                            <div class="input-group">
                                <label for="business-income">Business Income</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="business-income" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.businessIncome || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="rental-income">Rental Income</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="rental-income" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.rentalIncome || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="interest-dividends">Interest/Dividends</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="interest-dividends" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.interestDividends || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- Expenses Section -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📉 Monthly Expenses</h3>
                            <p>Enter all your regular monthly expenses</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="rent-emi">Rent / EMI *</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="rent-emi" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.rentEMI || ''}"
                                       required>
                            </div>
                            
                            <div class="input-group">
                                <label for="food-groceries">Food & Groceries *</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="food-groceries" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.foodGroceries || ''}"
                                       required>
                            </div>
                            
                            <div class="input-group">
                                <label for="transport">Transport</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="transport" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.transport || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="utilities">Utilities & Bills</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="utilities" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.utilities || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="medical">Medical</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="medical" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.medical || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="education">Education</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="education" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.education || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="entertainment">Entertainment</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="entertainment" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.entertainment || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="other-expenses">Other Expenses</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="other-expenses" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${budgetData.other || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- Navigation -->
                    <div class="page-navigation">
                        <div></div>
                        <div class="nav-btn-group">
                            <button type="button" class="btn btn-secondary" onclick="BudgetPage.saveDraft()">
                                💾 Save Draft
                            </button>
                            <button type="submit" class="btn btn-primary">
                                Continue →
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        `;

        this.setupEventListeners();
    },

    // Setup event listeners
    setupEventListeners: function () {
        const form = document.getElementById('budget-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAndContinue();
            });
        }

        // Add currency formatting to all inputs
        const currencyInputs = form.querySelectorAll('input[type="text"]');
        currencyInputs.forEach(input => {
            input.addEventListener('blur', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = Utils.formatNumber(value);
                }
            });

            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        // Auto-save on input (debounced)
        const autoSave = Utils.debounce(() => {
            this.saveDraft(true); // silent save
        }, 2000);

        currencyInputs.forEach(input => {
            input.addEventListener('input', autoSave);
        });
    },

    // Collect form data
    collectData: function () {
        return {
            salaryIncome: Utils.parseCurrency(document.getElementById('salary-income').value),
            businessIncome: Utils.parseCurrency(document.getElementById('business-income').value),
            rentalIncome: Utils.parseCurrency(document.getElementById('rental-income').value),
            interestDividends: Utils.parseCurrency(document.getElementById('interest-dividends').value),
            rentEMI: Utils.parseCurrency(document.getElementById('rent-emi').value),
            foodGroceries: Utils.parseCurrency(document.getElementById('food-groceries').value),
            transport: Utils.parseCurrency(document.getElementById('transport').value),
            utilities: Utils.parseCurrency(document.getElementById('utilities').value),
            medical: Utils.parseCurrency(document.getElementById('medical').value),
            education: Utils.parseCurrency(document.getElementById('education').value),
            entertainment: Utils.parseCurrency(document.getElementById('entertainment').value),
            other: Utils.parseCurrency(document.getElementById('other-expenses').value)
        };
    },

    // Save draft
    saveDraft: function (silent = false) {
        const data = this.collectData();
        Storage.saveBudget(data);

        if (!silent) {
            Utils.showToast('Budget data saved!', 'success');
        }
    },

    // Save and continue to next page
    saveAndContinue: function () {
        const data = this.collectData();

        // Validate required fields
        if (data.salaryIncome === 0 && data.businessIncome === 0) {
            Utils.showToast('Please enter at least one income source', 'error');
            return;
        }

        if (data.rentEMI === 0 && data.foodGroceries === 0) {
            Utils.showToast('Please enter at least basic expenses', 'error');
            return;
        }

        Storage.saveBudget(data);
        Utils.showToast('Budget saved successfully!', 'success');

        setTimeout(() => {
            window.location.hash = '#networth';
        }, 500);
    }
};
