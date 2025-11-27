// Insurance Page - Comprehensive Life Insurance Planning

const InsurancePage = {
    goals: [],
    assets: [],

    render: function () {
        const container = document.getElementById('page-insurance');
        if (!container) return;

        const insuranceData = Storage.getInsurance();
        const retirementData = Storage.getRetirement();

        container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>🛡️ Insurance Planning</h2>
                    <p>Comprehensive life insurance corpus calculation</p>
                </div>

                <div class="progress-indicator">
                    <div class="progress-step completed" data-label="Budget" onclick="window.location.hash='#budget'" title="Budget">💰</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Net Worth" onclick="window.location.hash='#networth'" title="Net Worth">🏛️</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Goals" onclick="window.location.hash='#goals'" title="Goals">🎯</div>
                    <div class="progress-line"></div>
                    <div class="progress-step active" data-label="Insurance" onclick="window.location.hash='#insurance'" title="Insurance">🛡️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Retirement" onclick="window.location.hash='#retirement'" title="Retirement">🏖️</div>
                </div>

                <form id="insurance-form">
                    <!-- Personal Information -->
                    <div class="card">
                        <div class="card-header">
                            <h3>👥 Personal & Family Information</h3>
                            <p>Basic details for insurance calculation</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="current-age">Current Age</label>
                                <input type="number" 
                                       id="current-age" 
                                       placeholder="43"
                                       min="18"
                                       max="100"
                                       value="${insuranceData.currentAge || retirementData.currentAge || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="spouse-age">Current Age of Spouse</label>
                                <input type="number" 
                                       id="spouse-age" 
                                       placeholder="42"
                                       min="18"
                                       max="100"
                                       value="${insuranceData.spouseAge || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="life-expect">Life Expectancy of Survivor</label>
                                <input type="number" 
                                       id="life-expect" 
                                       placeholder="80"
                                       min="60"
                                       max="120"
                                       value="${insuranceData.lifeExpectancy || 80}">
                                <small>How long will your family need support?</small>
                            </div>
                            
                            <div class="input-group">
                                <label>Years to Protect</label>
                                <input type="text" 
                                       id="years-protect" 
                                       readonly 
                                       style="background: var(--bg-secondary); cursor: not-allowed;"
                                       value="0 years">
                                <small>Automatically calculated</small>
                            </div>
                        </div>
                    </div>

                    <!-- Income & Expenses -->
                    <div class="card">
                        <div class="card-header">
                            <h3>💰 Monthly Household Expenses</h3>
                            <p>Expense portion your family will need after you</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="self-expense-portion">Your Portion of Household Expense (%)</label>
                                <input type="number" 
                                       id="self-expense-portion" 
                                       placeholder="8"
                                       min="0"
                                       max="100"
                                       step="0.1"
                                       value="${insuranceData.selfExpensePortion || 8}">
                                <small>What % of expenses are only for you?</small>
                            </div>
                            
                            <div class="input-group">
                                <label>Household Expense (Exclude Self)</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="household-exp-exclude" 
                                       class="with-prefix"
                                       readonly 
                                       style="background: var(--bg-secondary); cursor: not-allowed;"
                                       value="0">
                                <small>Monthly expense your family will need</small>
                            </div>
                        </div>
                    </div>

                    <!-- Financial Goals -->
                    <div class="card">
                        <div class="card-header">
                            <h3>🎯 Financial Goals Provision</h3>
                            <p>Future goals your family needs to achieve</p>
                        </div>
                        
                        <div id="goals-container"></div>
                        
                        <button type="button" id="add-goal-btn" class="btn btn-secondary" style="width: 100%; margin-top: var(--spacing-md);">
                            ➕ Add New Goal
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%); border-radius: 8px; border-left: 4px solid var(--success-color);">
                            <div style="font-size: 0.875rem; color: var(--text-muted);">Total Goal Value:</div>
                            <div id="total-goals" style="font-size: 1.5rem; font-weight: 700; color: var(--success-color); margin-top: 4px;">₹0</div>
                        </div>
                    </div>

                    <!-- Existing Assets -->
                    <div class="card">
                        <div class="card-header">
                            <h3>💎 Existing Assets</h3>
                            <p>Assets that can support your family (will reduce insurance need)</p>
                        </div>
                        
                        <div id="assets-container"></div>
                        
                        <button type="button" id="add-asset-btn" class="btn btn-secondary" style="width: 100%; margin-top: var(--spacing-md);">
                            ➕ Add New Asset
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(37, 99, 235, 0.05) 100%); border-radius: 8px; border-left: 4px solid var(--primary-color);">
                            <div style="font-size: 0.875rem; color: var(--text-muted);">Total Asset Value:</div>
                            <div id="total-assets" style="font-size: 1.5rem; font-weight: 700; color: var(--primary-color); margin-top: 4px;">₹0</div>
                        </div>
                    </div>

                    <!-- Liabilities -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📋 Outstanding Liabilities</h3>
                            <p>Loans and debts to be cleared</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="outstanding-loans">Current Value of Outstanding Loans</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="outstanding-loans" 
                                       class="with-prefix" 
                                       placeholder="200000"
                                       value="${insuranceData.outstandingLoans || insuranceData.liabilities || ''}">
                                <small>Home loan, car loan, personal loans, etc.</small>
                            </div>
                        </div>
                    </div>

                    <!-- Return Assumptions -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📈 Return & Inflation Assumptions</h3>
                            <p>Expected investment returns and inflation</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="expected-return">Expected Rate of Return (% p.a.)</label>
                                <input type="number" 
                                       id="expected-return" 
                                       placeholder="9.0"
                                       min="0"
                                       max="30"
                                       step="0.1"
                                       value="${insuranceData.expectedReturn || 9.0}">
                                <small>Expected return from investments</small>
                            </div>
                            
                            <div class="input-group">
                                <label for="inflation-rate">Rate of Inflation (% p.a.)</label>
                                <input type="number" 
                                       id="inflation-rate" 
                                       placeholder="7.0"
                                       min="0"
                                       max="20"
                                       step="0.1"
                                       value="${insuranceData.inflationRate || 7.0}">
                                <small>Expected inflation rate</small>
                            </div>
                            
                            <div class="input-group">
                                <label>Inflation Adjusted Return (% p.a.)</label>
                                <input type="text" 
                                       id="adjusted-return" 
                                       readonly 
                                       style="background: var(--bg-secondary); cursor: not-allowed;"
                                       value="0.00%">
                                <small>Real return after inflation</small>
                            </div>
                        </div>
                    </div>

                    <!-- Current Coverage -->
                    <div class="card">
                        <div class="card-header">
                            <h3>💼 Current Insurance Coverage</h3>
                            <p>Your existing insurance policies</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="current-life">Current Life Insurance Cover</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="current-life" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${insuranceData.currentLifeCover || ''}">
                            </div>
                            
                            <div class="input-group">
                                <label for="current-health">Current Health Insurance Cover</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="current-health" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${insuranceData.currentHealthCover || ''}">
                            </div>
                        </div>
                    </div>

                    <!-- Calculated Results -->
                    <div id="results-card" class="card" style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%); border: 2px solid var(--primary-color);">
                        <div class="card-header">
                            <h3>📊 Insurance Corpus Required</h3>
                            <p>Based on Expense Replacement + Loans + Goals method</p>
                        </div>
                        
                        <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));">
                            <div class="stat-card" style="background: rgba(255, 255, 255, 0.6); backdrop-filter: blur(10px);">
                                <div class="stat-label">Household Expense Provision</div>
                                <div class="stat-value" id="expense-provision" style="color: var(--primary-color);">₹0</div>
                                <small>PV of future household expenses</small>
                            </div>
                            
                            <div class="stat-card" style="background: rgba(255, 255, 255, 0.6);">
                                <div class="stat-label">Loan Provision</div>
                                <div class="stat-value" id="loan-provision" style="color: var(--primary-color);">₹0</div>
                                <small>Outstanding liabilities to clear</small>
                            </div>
                            
                            <div class="stat-card" style="background: rgba(255, 255, 255, 0.6);">
                                <div class="stat-label">Goal Provision</div>
                                <div class="stat-value" id="goal-provision" style="color: var(--primary-color);">₹0</div>
                                <small>Funds for future goals</small>
                            </div>
                        </div>
                        
                        <div style="margin-top: var(--spacing-xl); padding: var(--spacing-lg); background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); border-radius: 12px; box-shadow: var(--shadow-lg);">
                            <div style="font-size: 1rem; color: rgba(255, 255, 255, 0.9); font-weight: 600; margin-bottom: 8px;">TOTAL INSURANCE CORPUS REQUIRED</div>
                            <div id="total-corpus" style="font-size: 2.5rem; font-weight: 800; color: white; letter-spacing: -1px;">₹0</div>
                        </div>
                        
                        <div style="margin-top: var(--spacing-md); padding: var(--spacing-md); background: rgba(59, 130, 246, 0.1); border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 0.875rem; color: var(--text-muted);">Less: Total Assets</div>
                                <div id="total-assets-display" style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">₹0</div>
                            </div>
                            <div style="font-size: 2rem; color: var(--text-muted);">−</div>
                        </div>
                        
                        <div style="margin-top: var(--spacing-md); padding: var(--spacing-lg); background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%); border-radius: 12px; border: 2px solid var(--success-color);">
                            <div style="font-size: 1rem; color: var(--text-muted); font-weight: 600; margin-bottom: 8px;">NET INSURANCE REQUIRED</div>
                            <div id="net-insurance" style="font-size: 2.25rem; font-weight: 800; color: var(--success-color); letter-spacing: -1px;">₹0</div>
                            <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                After deducting existing assets
                            </small>
                        </div>
                        
                        <div class="stats-grid" style="margin-top: var(--spacing-lg); grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
                            <div class="stat-card">
                                <div class="stat-label">Current Life Cover</div>
                                <div class="stat-value" id="current-cover-display">₹0</div>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-label">Coverage Gap</div>
                                <div class="stat-value warning" id="coverage-gap">₹0</div>
                            </div>
                        </div>
                    </div>

                    <!-- Navigation -->
                    <div class="page-navigation">
                        <button type="button" class="btn btn-secondary" onclick="window.location.hash='#goals'">
                            ← Back
                        </button>
                        <div class="nav-btn-group">
                            <button type="button" class="btn btn-secondary" onclick="InsurancePage.saveDraft()">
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
        this.initializeGoals(insuranceData);
        this.initializeAssets(insuranceData);
        this.calculateAll();
    },

    initializeGoals: function (insuranceData) {
        // Get goals from Financial Goals page that are marked for insurance
        const goalsData = Storage.getGoals();
        const insuranceGoals = goalsData.goals ? goalsData.goals.filter(g => g.includeInInsurance === true) : [];

        // Convert to insurance goal format - use amountRequired (not value/allocatedAmount)
        // Insurance should cover the FULL goal amount, not just what's already allocated
        const importedGoals = insuranceGoals.map(g => ({
            name: g.name,
            value: g.amountRequired || g.value || 0  // Use amountRequired for insurance coverage
        }));

        // Use imported goals if available, otherwise use saved insurance goals or defaults
        if (importedGoals.length > 0) {
            this.goals = importedGoals;
        } else {
            this.goals = insuranceData.goals || [
                { name: 'Children Education', value: 0 },
                { name: 'Marriage', value: 0 }
            ];
        }

        if (this.goals.length === 0) {
            this.goals.push({ name: '', value: 0 });
        }

        this.renderGoals();
    },

    initializeAssets: function (insuranceData) {
        this.assets = insuranceData.assets || [
            { name: 'Savings & Investments', value: 0 }
        ];

        if (this.assets.length === 0) {
            this.assets.push({ name: '', value: 0 });
        }

        this.renderAssets();
    },

    renderGoals: function () {
        const container = document.getElementById('goals-container');
        if (!container) return;

        container.innerHTML = '';

        this.goals.forEach((goal, index) => {
            const goalDiv = document.createElement('div');
            goalDiv.className = 'goal-item';
            goalDiv.style.cssText = `
                display: grid;
                grid-template-columns: 1fr 1fr auto;
                gap: var(--spacing-md);
                padding: var(--spacing-md);
                background: rgba(255, 255, 255, 0.5);
                border-radius: 8px;
                margin-bottom: var(--spacing-md);
                align-items: start;
                transition: all 0.3s ease;
            `;

            const canRemove = this.goals.length > 1;

            goalDiv.innerHTML = `
                <div class="input-group" style="margin: 0;">
                    <label>Goal Name</label>
                    <input type="text" 
                           class="goal-name" 
                           data-index="${index}"
                           placeholder="e.g., Children Education"
                           value="${goal.name || ''}"
                           style="width: 100%;">
                </div>
                
                <div class="input-group" style="margin: 0;">
                    <label>Goal Value</label>
                    <span class="input-prefix">₹</span>
                    <input type="text" 
                           class="goal-value with-prefix" 
                           data-index="${index}"
                           placeholder="0"
                           value="${goal.value > 0 ? Utils.formatNumber(goal.value) : ''}"
                           style="width: 100%;">
                </div>
                
                <button type="button" 
                        class="remove-goal-btn" 
                        data-index="${index}"
                        ${!canRemove ? 'disabled' : ''}
                        style="
                            margin-top: 28px;
                            padding: 10px 16px;
                            background: ${canRemove ? 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)' : '#ccc'};
                            color: white;
                            border: none;
                            border-radius: 8px;
                            cursor: ${canRemove ? 'pointer' : 'not-allowed'};
                            font-weight: 600;
                            transition: all 0.3s ease;
                            box-shadow: ${canRemove ? '0 2px 8px rgba(239, 68, 68, 0.3)' : 'none'};
                            opacity: ${canRemove ? '1' : '0.5'};
                        ">
                    🗑️ Remove
                </button>
            `;

            container.appendChild(goalDiv);
        });

        this.setupGoalEventListeners();
    },

    renderAssets: function () {
        const container = document.getElementById('assets-container');
        if (!container) return;

        container.innerHTML = '';

        this.assets.forEach((asset, index) => {
            const assetDiv = document.createElement('div');
            assetDiv.className = 'asset-item';
            assetDiv.style.cssText = `
                display: grid;
                grid-template-columns: 1fr 1fr auto;
                gap: var(--spacing-md);
                padding: var(--spacing-md);
                background: rgba(255, 255, 255, 0.5);
                border-radius: 8px;
                margin-bottom: var(--spacing-md);
                align-items: start;
                transition: all 0.3s ease;
            `;

            const canRemove = this.assets.length > 1;

            assetDiv.innerHTML = `
                <div class="input-group" style="margin: 0;">
                    <label>Asset Name</label>
                    <input type="text" 
                           class="asset-name" 
                           data-index="${index}"
                           placeholder="e.g., Savings & Investments"
                           value="${asset.name || ''}"
                           style="width: 100%;">
                </div>
                
                <div class="input-group" style="margin: 0;">
                    <label>Asset Value</label>
                    <span class="input-prefix">₹</span>
                    <input type="text" 
                           class="asset-value with-prefix" 
                           data-index="${index}"
                           placeholder="0"
                           value="${asset.value > 0 ? Utils.formatNumber(asset.value) : ''}"
                           style="width: 100%;">
                </div>
                
                <button type="button" 
                        class="remove-asset-btn" 
                        data-index="${index}"
                        ${!canRemove ? 'disabled' : ''}
                        style="
                            margin-top: 28px;
                            padding: 10px 16px;
                            background: ${canRemove ? 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)' : '#ccc'};
                            color: white;
                            border: none;
                            border-radius: 8px;
                            cursor: ${canRemove ? 'pointer' : 'not-allowed'};
                            font-weight: 600;
                            transition: all 0.3s ease;
                            box-shadow: ${canRemove ? '0 2px 8px rgba(239, 68, 68, 0.3)' : 'none'};
                            opacity: ${canRemove ? '1' : '0.5'};
                        ">
                    🗑️ Remove
                </button>
            `;

            container.appendChild(assetDiv);
        });

        this.setupAssetEventListeners();
    },

    setupGoalEventListeners: function () {
        document.querySelectorAll('.goal-name').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.goals[index].name = e.target.value;
                this.saveDraft(true);
            });
        });

        document.querySelectorAll('.goal-value').forEach(input => {
            input.addEventListener('blur', (e) => {
                const index = parseInt(e.target.dataset.index);
                const value = Utils.parseCurrency(e.target.value);
                this.goals[index].value = value;

                if (value > 0) {
                    e.target.value = Utils.formatNumber(value);
                }

                this.calculateAll();
                this.saveDraft(true);
            });

            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        document.querySelectorAll('.remove-goal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeGoal(index);
            });
        });

        const addBtn = document.getElementById('add-goal-btn');
        if (addBtn) {
            addBtn.onclick = () => this.addGoal();
        }
    },

    setupAssetEventListeners: function () {
        document.querySelectorAll('.asset-name').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.assets[index].name = e.target.value;
                this.saveDraft(true);
            });
        });

        document.querySelectorAll('.asset-value').forEach(input => {
            input.addEventListener('blur', (e) => {
                const index = parseInt(e.target.dataset.index);
                const value = Utils.parseCurrency(e.target.value);
                this.assets[index].value = value;

                if (value > 0) {
                    e.target.value = Utils.formatNumber(value);
                }

                this.calculateAll();
                this.saveDraft(true);
            });

            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        document.querySelectorAll('.remove-asset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeAsset(index);
            });
        });

        const addBtn = document.getElementById('add-asset-btn');
        if (addBtn) {
            addBtn.onclick = () => this.addAsset();
        }
    },

    addGoal: function () {
        this.goals.push({ name: '', value: 0 });
        this.renderGoals();
        this.calculateAll();

        const goalInputs = document.querySelectorAll('.goal-name');
        if (goalInputs.length > 0) {
            goalInputs[goalInputs.length - 1].focus();
        }
    },

    removeGoal: function (index) {
        if (this.goals.length > 1) {
            this.goals.splice(index, 1);
            this.renderGoals();
            this.calculateAll();
            this.saveDraft(true);
        }
    },

    addAsset: function () {
        this.assets.push({ name: '', value: 0 });
        this.renderAssets();
        this.calculateAll();

        const assetInputs = document.querySelectorAll('.asset-name');
        if (assetInputs.length > 0) {
            assetInputs[assetInputs.length - 1].focus();
        }
    },

    removeAsset: function (index) {
        if (this.assets.length > 1) {
            this.assets.splice(index, 1);
            this.renderAssets();
            this.calculateAll();
            this.saveDraft(true);
        }
    },

    setupEventListeners: function () {
        const form = document.getElementById('insurance-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAndContinue();
            });
        }

        const currencyInputs = form.querySelectorAll('input[type="text"].with-prefix');
        currencyInputs.forEach(input => {
            if (!input.readOnly && !input.classList.contains('goal-value') && !input.classList.contains('asset-value')) {
                input.addEventListener('blur', (e) => {
                    const value = Utils.parseCurrency(e.target.value);
                    if (value > 0) {
                        e.target.value = Utils.formatNumber(value);
                    }
                    this.calculateAll();
                });

                input.addEventListener('focus', (e) => {
                    const value = Utils.parseCurrency(e.target.value);
                    if (value > 0) {
                        e.target.value = value;
                    }
                });
            }
        });

        const allInputs = form.querySelectorAll('input:not([readonly])');
        allInputs.forEach(input => {
            if (!input.classList.contains('goal-name') && !input.classList.contains('goal-value') &&
                !input.classList.contains('asset-name') && !input.classList.contains('asset-value')) {
                input.addEventListener('input', () => {
                    this.calculateAll();
                });
            }
        });

        const autoSave = Utils.debounce(() => {
            this.saveDraft(true);
        }, 2000);

        allInputs.forEach(input => {
            input.addEventListener('input', autoSave);
        });
    },

    getTotalGoalValue: function () {
        if (!this.goals || this.goals.length === 0) return 0;
        return this.goals.reduce((total, goal) => total + (goal.value || 0), 0);
    },

    getTotalAssetValue: function () {
        if (!this.assets || this.assets.length === 0) return 0;
        return this.assets.reduce((total, asset) => total + (asset.value || 0), 0);
    },

    calculateAll: function () {
        const budgetData = Storage.getBudget();
        const totalExpenses = Calculator.calculateTotalExpenses(budgetData);

        const currentAge = parseInt(document.getElementById('current-age')?.value || 0);
        const lifeExpectancy = parseInt(document.getElementById('life-expect')?.value || 80);
        const selfExpensePortion = parseFloat(document.getElementById('self-expense-portion')?.value || 0);
        const expectedReturn = parseFloat(document.getElementById('expected-return')?.value || 9);
        const inflationRate = parseFloat(document.getElementById('inflation-rate')?.value || 7);
        const outstandingLoans = Utils.parseCurrency(document.getElementById('outstanding-loans')?.value || 0);
        const currentLifeCover = Utils.parseCurrency(document.getElementById('current-life')?.value || 0);

        const yearsToProtect = Math.max(0, lifeExpectancy - currentAge);
        const householdExpenseExcludeSelf = totalExpenses * (1 - (selfExpensePortion / 100));
        const totalGoalValue = this.getTotalGoalValue();
        const totalAssetValue = this.getTotalAssetValue();
        const inflationAdjustedReturn = Calculator.calculateInflationAdjustedReturn(expectedReturn, inflationRate);

        const corpus = Calculator.calculateInsuranceCorpus({
            householdExpenseExcludeSelf,
            yearsToProtect,
            inflationAdjustedReturn,
            outstandingLoans,
            totalGoalValue
        });

        const netInsuranceRequired = Math.max(0, corpus.totalCorpus - totalAssetValue);
        const coverageGap = Math.max(0, netInsuranceRequired - currentLifeCover);

        document.getElementById('years-protect').value = yearsToProtect + ' years';
        document.getElementById('household-exp-exclude').value = Utils.formatNumber(householdExpenseExcludeSelf);
        document.getElementById('total-goals').textContent = Utils.formatCurrency(totalGoalValue);
        document.getElementById('total-assets').textContent = Utils.formatCurrency(totalAssetValue);
        document.getElementById('adjusted-return').value = inflationAdjustedReturn.toFixed(2) + '%';

        document.getElementById('expense-provision').textContent = Utils.formatCurrency(corpus.householdExpenseProvision);
        document.getElementById('loan-provision').textContent = Utils.formatCurrency(corpus.loanProvision);
        document.getElementById('goal-provision').textContent = Utils.formatCurrency(corpus.goalProvision);
        document.getElementById('total-corpus').textContent = Utils.formatCurrency(corpus.totalCorpus);
        document.getElementById('total-assets-display').textContent = Utils.formatCurrency(totalAssetValue);
        document.getElementById('net-insurance').textContent = Utils.formatCurrency(netInsuranceRequired);
        document.getElementById('current-cover-display').textContent = Utils.formatCurrency(currentLifeCover);
        document.getElementById('coverage-gap').textContent = Utils.formatCurrency(coverageGap);

        const gapDisplay = document.getElementById('coverage-gap');
        if (coverageGap === 0 && currentLifeCover > 0) {
            gapDisplay.className = 'stat-value success';
            gapDisplay.textContent = '✓ Adequate';
        } else {
            gapDisplay.className = 'stat-value warning';
        }
    },

    collectData: function () {
        const budgetData = Storage.getBudget();
        const totalExpenses = Calculator.calculateTotalExpenses(budgetData);

        return {
            currentAge: parseInt(document.getElementById('current-age').value) || 0,
            spouseAge: parseInt(document.getElementById('spouse-age').value) || 0,
            lifeExpectancy: parseInt(document.getElementById('life-expect').value) || 80,
            selfExpensePortion: parseFloat(document.getElementById('self-expense-portion').value) || 0,
            householdExpenseExcludeSelf: totalExpenses * (1 - (parseFloat(document.getElementById('self-expense-portion').value) || 0) / 100),
            goals: this.goals || [],
            totalGoalValue: this.getTotalGoalValue(),
            assets: this.assets || [],
            totalAssetValue: this.getTotalAssetValue(),
            outstandingLoans: Utils.parseCurrency(document.getElementById('outstanding-loans').value),
            expectedReturn: parseFloat(document.getElementById('expected-return').value) || 9,
            inflationRate: parseFloat(document.getElementById('inflation-rate').value) || 7,
            currentLifeCover: Utils.parseCurrency(document.getElementById('current-life').value),
            currentHealthCover: Utils.parseCurrency(document.getElementById('current-health').value)
        };
    },

    saveDraft: function (silent = false) {
        const data = this.collectData();
        Storage.saveInsurance(data);

        if (!silent) {
            Utils.showToast('Insurance data saved!', 'success');
        }
    },

    saveAndContinue: function () {
        const data = this.collectData();
        Storage.saveInsurance(data);

        Utils.showToast('Insurance data saved successfully!', 'success');

        setTimeout(() => {
            window.location.hash = '#retirement';
        }, 500);
    }
};
