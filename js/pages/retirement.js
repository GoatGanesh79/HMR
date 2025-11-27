// Retirement Planning Page

const RetirementPage = {
    // Initialize retirement page
    render: function () {
        const container = document.getElementById('page-retirement');
        if (!container) return;

        const retirementData = Storage.getRetirement();

        container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>🏖️ Retirement Planning</h2>
                    <p>Plan for a comfortable retirement</p>
                </div>

                <div class="progress-indicator">
                    <div class="progress-step completed" data-label="Budget" onclick="window.location.hash='#budget'" title="Budget">💰</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Net Worth" onclick="window.location.hash='#networth'" title="Net Worth">🏛️</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Goals" onclick="window.location.hash='#goals'" title="Goals">🎯</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Insurance" onclick="window.location.hash='#insurance'" title="Insurance">🛡️</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step active" data-label="Retirement" onclick="window.location.hash='#retirement'" title="Retirement">🏖️</div>
                </div>


                <form id="retirement-form">
                    <div class="card">
                        <div class="card-header">
                            <h3>📅 Age & Timeline</h3>
                            <p>Define your retirement timeline</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="current-age">Current Age *</label>
                                <input type="number" 
                                       id="current-age" 
                                       placeholder="30"
                                       min="18"
                                       max="100"
                                       value="${retirementData.currentAge || 30}"
                                       required>
                            </div>
                            
                            <div class="input-group">
                                <label for="retirement-age">Retirement Age *</label>
                                <input type="number" 
                                       id="retirement-age" 
                                       placeholder="60"
                                       min="40"
                                       max="100"
                                       value="${retirementData.retirementAge || 60}"
                                       required>
                            </div>
                            
                            <div class="input-group">
                                <label for="life-expectancy">Life Expectancy *</label>
                                <input type="number" 
                                       id="life-expectancy" 
                                       placeholder="85"
                                       min="60"
                                       max="120"
                                       value="${retirementData.lifeExpectancy || 85}"
                                       required>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3>💰 Savings & Contributions</h3>
                            <p>Your retirement savings and monthly contributions</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="current-savings">Current Retirement Savings</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="current-savings" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${retirementData.currentSavings || ''}">
                                <small style="color: var(--text-muted); margin-top: 4px; display: block;">
                                    PF, NPS, retirement funds, etc.
                                </small>
                            </div>
                            
                            <div class="input-group">
                                <label for="monthly-contribution">Monthly Contribution</label>
                                <span class="input-prefix">₹</span>
                                <input type="text" 
                                       id="monthly-contribution" 
                                       class="with-prefix" 
                                       placeholder="0"
                                       value="${retirementData.monthlyContribution || ''}">
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3>📈 Return & Inflation Assumptions</h3>
                            <p>Expected returns and inflation for different phases</p>
                        </div>
                        
                        <div class="form-grid">
                            <div class="input-group">
                                <label for="pre-retirement-return">Pre-Retirement Return (% p.a.)</label>
                                <input type="number" 
                                       id="pre-retirement-return" 
                                       placeholder="12"
                                       min="0"
                                       max="30"
                                       step="0.5"
                                       value="${retirementData.preRetirementReturn || 12}">
                                <small style="color: var(--text-muted); margin-top: 4px; display: block;">
                                    Expected return on investments until retirement
                                </small>
                            </div>
                            
                            <div class="input-group">
                                <label for="post-retirement-return">Post-Retirement Return (% p.a.)</label>
                                <input type="number" 
                                       id="post-retirement-return" 
                                       placeholder="8"
                                       min="0"
                                       max="20"
                                       step="0.5"
                                       value="${retirementData.postRetirementReturn || 8}">
                                <small style="color: var(--text-muted); margin-top: 4px; display: block;">
                                    Conservative return after retirement
                                </small>
                            </div>
                            
                            <div class="input-group">
                                <label for="post-retirement-inflation">Post-Retirement Inflation (% p.a.)</label>
                                <input type="number" 
                                       id="post-retirement-inflation" 
                                       placeholder="6"
                                       min="0"
                                       max="15"
                                       step="0.5"
                                       value="${retirementData.postRetirementInflation || 6}">
                                <small style="color: var(--text-muted); margin-top: 4px; display: block;">
                                    Expected inflation during retirement
                                </small>
                            </div>
                        </div>
                    </div>

                    <!-- Retirement Analysis Results -->
                    <div id="retirement-results" class="card" style="display: none; background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-color: var(--success-color);">
                        <div class="card-header">
                            <h3>📊 Retirement Analysis</h3>
                            <p>Comprehensive retirement planning calculations</p>
                        </div>
                        
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-label">Future Value of Savings</div>
                                <div class="stat-value" id="fv-savings">₹0</div>
                                <small style="color: var(--text-muted); margin-top: 0.5rem; display: block;">
                                    Current savings at retirement
                                </small>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-label">Post-Retirement Expense</div>
                                <div class="stat-value warning" id="post-retirement-expense">₹0/mo</div>
                                <small style="color: var(--text-muted); margin-top: 0.5rem; display: block;">
                                    Inflation-adjusted monthly expense
                                </small>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-label">Inflation-Adjusted Return</div>
                                <div class="stat-value" id="inflation-adjusted-return">0%</div>
                                <small style="color: var(--text-muted); margin-top: 0.5rem; display: block;">
                                    Real return after inflation
                                </small>
                            </div>
                        </div>
                        
                        <div class="stats-grid" style="margin-top: var(--spacing-lg);">
                            <div class="stat-card" style="grid-column: span 2;">
                                <div class="stat-label">Total Corpus Required</div>
                                <div class="stat-value success" id="corpus-required">₹0</div>
                                <small style="color: var(--text-muted); margin-top: 0.5rem; display: block;">
                                    Total funds needed at retirement
                                </small>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-label">Balance to Achieve</div>
                                <div class="stat-value warning" id="balance-corpus">₹0</div>
                                <small style="color: var(--text-muted); margin-top: 0.5rem; display: block;">
                                    Gap to fill with investments
 </small>
                            </div>
                        </div>
                        
                        <div style="margin-top: var(--spacing-2xl); padding: var(--spacing-xl); background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(16, 185, 129, 0.15) 100%); border: 2px solid var(--success-color); border-radius: var(--radius-xl); text-align: center;">
                            <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--spacing-sm);">
                                💰 Monthly Investment Needed
                            </div>
                            <div style="font-size: var(--font-size-4xl); font-weight: 900; color: var(--success-color);" id="monthly-investment">
                                ₹0
                            </div>
                            <small style="color: var(--text-muted); margin-top: var(--spacing-sm); display: block;">
                                Required monthly SIP to achieve retirement corpus
                            </small>
                        </div>
                    </div>

                    <div class="card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-color: var(--success-color);">
                        <div class="card-header">
                            <h3>🔥 FIRE Analysis</h3>
                            <p>Financial Independence, Retire Early - based on the 4% rule</p>
                        </div>
                        
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-label">Your FIRE Number</div>
                                <div class="stat-value success" id="fire-number">₹0</div>
                                <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                    25× annual expenses
                                </small>
                            </div>
                            <div class="stat-card">
                                <div class="stat-label">Projected FIRE Age</div>
                                <div class="stat-value success" id="fire-age">-</div>
                                <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                    When you achieve financial independence
                                </small>
                            </div>
                            <div class="stat-card">
                                <div class="stat-label">Years to FIRE</div>
                                <div class="stat-value success" id="years-to-fire">-</div>
                                <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                    Based on current savings rate
                                </small>
                            </div>
                        </div>
                    </div>

                    <!-- Navigation -->
                    <div class="page-navigation">
                        <button type="button" class="btn btn-secondary" onclick="window.location.hash='#insurance'">
                            ← Back
                        </button>
                        <div class="nav-btn-group">
                            <button type="button" class="btn btn-secondary" onclick="RetirementPage.saveDraft()">
                                💾 Save Draft
                            </button>
                            <button type="submit" class="btn btn-primary">
                                Continue to Summary →
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        `;

        this.setupEventListeners();
        this.calculateProjection();
    },

    // Setup event listeners
    setupEventListeners: function () {
        const form = document.getElementById('retirement-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAndContinue();
            });
        }

        // Currency formatting
        const currencyInputs = form.querySelectorAll('input[type="text"]');
        currencyInputs.forEach(input => {
            input.addEventListener('blur', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = Utils.formatNumber(value);
                }
                this.calculateProjection();
            });

            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        // Update projection on any input change
        const allInputs = form.querySelectorAll('input');
        allInputs.forEach(input => {
            input.addEventListener('input', () => {
                this.calculateProjection();
            });
        });

        // Auto-save
        const autoSave = Utils.debounce(() => {
            this.saveDraft(true);
        }, 2000);

        allInputs.forEach(input => {
            input.addEventListener('input', autoSave);
        });
    },

    // Calculate retirement and FIRE projections - Excel-based model
    calculateProjection: function () {
        const data = this.collectData();
        const budgetData = Storage.getBudget();
        const totalExpenses = Calculator.calculateTotalExpenses(budgetData);
        const totalIncome = Calculator.calculateTotalIncome(budgetData);
        const monthlySavings = totalIncome - totalExpenses;

        // Calculate comprehensive retirement analysis using Excel model
        const retirementAnalysis = Calculator.calculateRetirementCorpus(data, totalExpenses);

        // Show retirement results section
        const resultsSection = document.getElementById('retirement-results');
        if (resultsSection) {
            resultsSection.style.display = 'block';
        }

        // Update Excel-based retirement analysis display
        document.getElementById('fv-savings').textContent = Utils.formatCurrency(retirementAnalysis.futureValueOfSavings);
        document.getElementById('post-retirement-expense').textContent = Utils.formatCurrency(retirementAnalysis.postRetirementExpense) + '/mo';
        document.getElementById('inflation-adjusted-return').textContent = retirementAnalysis.inflationAdjustedReturn.toFixed(2) + '%';
        document.getElementById('corpus-required').textContent = Utils.formatCurrency(retirementAnalysis.corpusRequired);
        document.getElementById('balance-corpus').textContent = Utils.formatCurrency(retirementAnalysis.balanceCorpus);
        document.getElementById('monthly-investment').textContent = Utils.formatCurrency(retirementAnalysis.monthlyInvestmentNeeded);


        // Calculate FIRE metrics
        const annualExpenses = totalExpenses * 12;
        const fireNumber = Calculator.calculateFIRENumber(annualExpenses);
        const fireAge = Calculator.calculateFIREAge(
            data.currentAge,
            data.currentSavings,
            monthlySavings,
            fireNumber,
            data.preRetirementReturn || 12
        );

        // Update FIRE display
        document.getElementById('fire-number').textContent = Utils.formatCurrency(fireNumber);

        if (fireAge !== null) {
            document.getElementById('fire-age').textContent = fireAge + ' years';
            const yearsToFire = fireAge - data.currentAge;
            document.getElementById('years-to-fire').textContent = yearsToFire > 0 ? yearsToFire + ' years' : 'Achieved! 🎉';

            // Add congratulations if FIRE already achieved
            if (yearsToFire <= 0) {
                document.getElementById('fire-age').innerHTML = fireAge + ' years<br><span style="color: var(--success-color); font-size: 0.8rem; font-weight: 600;">✅ FIRE Achieved!</span>';
            }
        } else {
            document.getElementById('fire-age').textContent = 'Not achievable';
            document.getElementById('years-to-fire').textContent = 'Increase savings';
        }
    },

    // Collect form data
    collectData: function () {
        return {
            currentAge: parseInt(document.getElementById('current-age').value) || 30,
            retirementAge: parseInt(document.getElementById('retirement-age').value) || 60,
            lifeExpectancy: parseInt(document.getElementById('life-expectancy').value) || 85,
            currentSavings: Utils.parseCurrency(document.getElementById('current-savings').value),
            monthlyContribution: Utils.parseCurrency(document.getElementById('monthly-contribution').value),
            preRetirementReturn: parseFloat(document.getElementById('pre-retirement-return').value) || 12,
            postRetirementReturn: parseFloat(document.getElementById('post-retirement-return').value) || 8,
            postRetirementInflation: parseFloat(document.getElementById('post-retirement-inflation').value) || 6,
            // Legacy fields for compatibility
            expectedInflation: parseFloat(document.getElementById('post-retirement-inflation').value) || 6,
            expectedReturn: parseFloat(document.getElementById('pre-retirement-return').value) || 12
        };
    },

    // Save draft
    saveDraft: function (silent = false) {
        const data = this.collectData();
        Storage.saveRetirement(data);

        if (!silent) {
            Utils.showToast('Retirement data saved!', 'success');
        }
    },

    // Save and continue
    saveAndContinue: function () {
        try {
            console.log('=== saveAndContinue called ===');
            const data = this.collectData();
            console.log('Data collected:', data);

            // Validate ages
            if (data.currentAge >= data.retirementAge) {
                console.log('Validation failed: age check 1');
                Utils.showToast('Retirement age must be greater than current age', 'error');
                return;
            }

            if (data.retirementAge >= data.lifeExpectancy) {
                console.log('Validation failed: age check 2');
                Utils.showToast('Life expectancy must be greater than retirement age', 'error');
                return;
            }

            console.log('Saving retirement data...');
            const saved = Storage.saveRetirement(data);
            console.log('Retirement data saved:', saved);


            console.log('Showing toast...');
            Utils.showToast('Retirement data saved!', 'success');

            console.log('Navigating to summary...');
            setTimeout(() => {
                window.location.hash = '#summary';
                console.log('Hash set to:', window.location.hash);
            }, 100);
        } catch (error) {
            console.error('=== ERROR in saveAndContinue ===', error);
            Utils.showToast('Error: ' + error.message, 'error');
        }
    }
};
