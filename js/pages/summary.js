// Summary Dashboard Page

const SummaryPage = {
    // Initialize summary page
    render: function () {
        const container = document.getElementById('page-summary');
        if (!container) return;

        // Generate fresh summary
        const summary = Calculator.generateSummary();

        const today = new Date().toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>📊 Financial Summary</h2>
                    <p>Personalized summary generated on ${today}</p>
                </div>

                <!-- Key Metrics -->
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-label">Total Monthly Income</div>
                        <div class="stat-value success">${Utils.formatCurrency(summary.totalIncome)}</div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-label">Total Monthly Expenses</div>
                        <div class="stat-value warning">${Utils.formatCurrency(summary.totalExpenses)}</div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-label">Monthly Savings</div>
                        <div class="stat-value ${summary.monthlySavings > 0 ? 'success' : 'warning'}">
                            ${Utils.formatCurrency(summary.monthlySavings)}
                        </div>
                    </div>
                    
                    <div class="stat-card">
                        <div class="stat-label">Savings Rate</div>
                        <div class="stat-value">${summary.savingsRate.toFixed(1)}%</div>
                    </div>
                </div>

                <!-- Net Worth Summary -->
                <div class="card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-color: var(--success-color);">
                    <div class="card-header">
                        <h3>💎 Net Worth Summary</h3>
                        <p>Overview of your assets and liabilities</p>
                    </div>
                    <div id="networth-summary-container">
                        <!-- Net worth content will be rendered here -->
                    </div>
                </div>

                <!-- Insurance Recommendation -->
                <div class="card" style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%); border-color: var(--primary-color);">
                    <div class="card-header">
                        <h3>🛡️ Insurance Recommendation</h3>
                        <p>Comprehensive life insurance corpus calculation</p>
                    </div>
                    <div id="insurance-summary-container">
                        <!-- Insurance content will be rendered here -->
                    </div>
                </div>

                <!-- Goal Planning Analysis -->
                <div class="card" style="background: linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%); border-color: var(--accent-color);">
                    <div class="card-header">
                        <h3>🎯 Goal Planning Analysis</h3>
                        <p>Future value & SIP calculations for your financial goals</p>
                    </div>
                    
                    <div id="goal-planning-container">
                        <!-- Goal planning content will be rendered here -->
                    </div>
                </div>

                <!-- Retirement Planning -->
                <div class="card" style="background: linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 88, 12, 0.1) 100%); border-color: var(--warning-color);">
                    <div class="card-header">
                        <h3>🏖️ Retirement Planning</h3>
                        <p>Comprehensive retirement corpus calculation</p>
                    </div>
                    <div id="retirement-summary-container">
                        <!-- Retirement planning content will be rendered here -->
                    </div>
                </div>

                <!-- FIRE Analysis -->
                <div class="card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%); border-color: var(--success-color);">
                    <div class="card-header">
                        <h3>🔥 FIRE Status</h3>
                        <p>Financial Independence, Retire Early Analysis</p>
                    </div>
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-label">FIRE Number</div>
                            <div class="stat-value success">${Utils.formatCurrency(summary.fireNumber || 0)}</div>
                            <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                25× annual expenses
                            </small>
                        </div>
                        <div class="stat-card">
                            <div class="stat-label">Projected FIRE Age</div>
                            <div class="stat-value success">
                                ${summary.fireAge ? summary.fireAge + ' years' : 'Not achievable'}
                            </div>
                            <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                                Based on current savings rate
                            </small>
                        </div>
                    </div>
                </div>

                <!-- Financial Health Tips -->
                <div class="card">
                    <div class="card-header">
                        <h3>💡 Financial Health Insights</h3>
                    </div>
                    <div id="financial-insights" style="color: var(--text-secondary); line-height: 1.8;">
                        <!-- Dynamically generated insights -->
                    </div>
                </div>

                <!-- Actions -->
                <div class="page-navigation" style="margin-top: var(--spacing-2xl);">
                    <button type="button" class="btn btn-secondary" onclick="window.location.hash='#budget'">
                        ← Edit Budget
                    </button>
                    <div class="nav-btn-group">
                        <button type="button" class="btn btn-secondary" onclick="SummaryPage.printSummary()">
                            🖨️ Print Summary
                        </button>
                        <button type="button" class="btn btn-primary" onclick="SummaryPage.downloadPDF()">
                            📄 Download PDF
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Generate insights
        this.generateInsights(summary);

        // Render net worth summary
        this.renderNetworthSummary();

        // Render insurance summary
        this.renderInsuranceSummary();

        // Generate goal planning analysis
        this.renderGoalPlanning();

        // Render retirement planning
        this.renderRetirementPlanning();
    },

    // Render net worth summary
    renderNetworthSummary: function () {
        const container = document.getElementById('networth-summary-container');
        if (!container) return;

        const networthData = Storage.getNetworth();
        const financialAssets = networthData.financialAssets || [];
        const physicalAssets = networthData.physicalAssets || [];
        const liabilities = networthData.liabilities || [];

        // Calculate totals
        const totalFinancial = financialAssets.reduce((sum, asset) => sum + (Utils.parseCurrency(asset.value) || 0), 0);
        const totalPhysical = physicalAssets.reduce((sum, asset) => sum + (Utils.parseCurrency(asset.value) || 0), 0);
        const totalAssets = totalFinancial + totalPhysical;
        const totalLiabilities = liabilities.reduce((sum, liability) => sum + (Utils.parseCurrency(liability.value) || 0), 0);
        const netWorth = totalAssets - totalLiabilities;

        if (totalAssets === 0 && totalLiabilities === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: var(--spacing-xl); color: var(--text-muted);">
                    <p>No assets or liabilities recorded yet. Add them in the <a href="#networth" style="color: var(--primary-color); text-decoration: none; font-weight: 600;">Net Worth page</a>.</p>
                </div>
            `;
            return;
        }

        // Group financial assets by category
        const categoryTotals = {};
        financialAssets.forEach(asset => {
            const category = asset.category || 'Uncategorized';
            const value = Utils.parseCurrency(asset.value) || 0;
            if (value > 0) {
                categoryTotals[category] = (categoryTotals[category] || 0) + value;
            }
        });

        // Build financial assets HTML by category
        let financialHTML = '';
        if (Object.keys(categoryTotals).length > 0) {
            Object.entries(categoryTotals).forEach(([category, value]) => {
                const percentage = ((value / totalFinancial) * 100).toFixed(1);
                financialHTML += `
                    <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid var(--border-color);">
                        <span style="color: var(--text-secondary);">${category}</span>
                        <span style="color: var(--text-primary); font-weight: 600;">${Utils.formatCurrency(value)} <span style="color: var(--text-muted); font-size: var(--font-size-sm);">(${percentage}%)</span></span>
                    </div>
                `;
            });
        } else {
            financialHTML = '<div style="color: var(--text-muted); text-align: center; padding: var(--spacing-md);">No financial assets</div>';
        }

        // Build physical assets HTML
        let physicalHTML = '';
        if (physicalAssets.length > 0 && totalPhysical > 0) {
            physicalAssets.forEach(asset => {
                const value = Utils.parseCurrency(asset.value) || 0;
                if (value > 0) {
                    physicalHTML += `
                        <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid var(--border-color);">
                            <span style="color: var(--text-secondary);">${asset.name || 'Unnamed Asset'}</span>
                            <span style="color: var(--text-primary); font-weight: 600;">${Utils.formatCurrency(value)}</span>
                        </div>
                    `;
                }
            });
        } else {
            physicalHTML = '<div style="color: var(--text-muted); text-align: center; padding: var(--spacing-md);">No physical assets</div>';
        }

        // Build liabilities HTML
        let liabilitiesHTML = '';
        if (liabilities.length > 0 && totalLiabilities > 0) {
            liabilities.forEach(liability => {
                const value = Utils.parseCurrency(liability.value) || 0;
                if (value > 0) {
                    liabilitiesHTML += `
                        <div style="display: flex; justify-content: space-between; padding: var(--spacing-sm) 0; border-bottom: 1px solid var(--border-color);">
                            <span style="color: var(--text-secondary);">${liability.name || 'Unnamed Liability'}</span>
                            <span style="color: var(--error-color); font-weight: 600;">${Utils.formatCurrency(value)}</span>
                        </div>
                    `;
                }
            });
        } else {
            liabilitiesHTML = '<div style="color: var(--text-muted); text-align: center; padding: var(--spacing-md);">No liabilities</div>';
        }

        container.innerHTML = `
            <div class="stats-grid" style="margin-bottom: var(--spacing-lg);">
                <div class="stat-card">
                    <div class="stat-label">Total Assets</div>
                    <div class="stat-value success">${Utils.formatCurrency(totalAssets)}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Total Liabilities</div>
                    <div class="stat-value warning">${Utils.formatCurrency(totalLiabilities)}</div>
                </div>
                <div class="stat-card" style="grid-column: span 2;">
                    <div class="stat-label">Net Worth</div>
                    <div class="stat-value" style="font-size: var(--font-size-4xl); color: var(--success-color);">${Utils.formatCurrency(netWorth)}</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
                <div>
                    <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md); font-size: var(--font-size-lg);">📊 Financial Assets</h4>
                    <div style="background: rgba(255, 255, 255, 0.03); padding: var(--spacing-md); border-radius: var(--radius-md);">
                        ${financialHTML}
                        <div style="display: flex; justify-content: space-between; padding-top: var(--spacing-md); margin-top: var(--spacing-md); border-top: 2px solid var(--primary-color);">
                            <span style="color: var(--text-primary); font-weight: 700;">Total</span>
                            <span style="color: var(--success-color); font-weight: 700; font-size: var(--font-size-lg);">${Utils.formatCurrency(totalFinancial)}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md); font-size: var(--font-size-lg);">🏠 Physical Assets</h4>
                    <div style="background: rgba(255, 255, 255, 0.03); padding: var(--spacing-md); border-radius: var(--radius-md);">
                        ${physicalHTML}
                        <div style="display: flex; justify-content: space-between; padding-top: var(--spacing-md); margin-top: var(--spacing-md); border-top: 2px solid var(--accent-color);">
                            <span style="color: var(--text-primary); font-weight: 700;">Total</span>
                            <span style="color: var(--success-color); font-weight: 700; font-size: var(--font-size-lg);">${Utils.formatCurrency(totalPhysical)}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 style="color: var(--text-primary); margin-bottom: var(--spacing-md); font-size: var(--font-size-lg);">📉 Liabilities</h4>
                    <div style="background: rgba(255, 255, 255, 0.03); padding: var(--spacing-md); border-radius: var(--radius-md);">
                        ${liabilitiesHTML}
                        <div style="display: flex; justify-content: space-between; padding-top: var(--spacing-md); margin-top: var(--spacing-md); border-top: 2px solid var(--error-color);">
                            <span style="color: var(--text-primary); font-weight: 700;">Total</span>
                            <span style="color: var(--error-color); font-weight: 700; font-size: var(--font-size-lg);">${Utils.formatCurrency(totalLiabilities)}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // Render insurance summary with comprehensive calculation
    renderInsuranceSummary: function () {
        const container = document.getElementById('insurance-summary-container');
        if (!container) return;

        const budgetData = Storage.getBudget();
        const insuranceData = Storage.getInsurance();
        const goalsData = Storage.getGoals();

        const totalExpenses = Calculator.calculateTotalExpenses(budgetData);
        const currentAge = insuranceData.currentAge || 30;
        const lifeExpectancy = insuranceData.lifeExpectancy || 80;
        const selfExpensePortion = insuranceData.selfExpensePortion || 8;
        const expectedReturn = insuranceData.expectedReturn || 9;
        const inflationRate = insuranceData.inflationRate || 7;
        const outstandingLoans = insuranceData.outstandingLoans || 0;
        const currentLifeCover = insuranceData.currentLifeCover || 0;

        const yearsToProtect = Math.max(0, lifeExpectancy - currentAge);
        const householdExpenseExcludeSelf = totalExpenses * (1 - (selfExpensePortion / 100));
        const inflationAdjustedReturn = Calculator.calculateInflationAdjustedReturn(expectedReturn, inflationRate);

        // Get goals marked for insurance - use FULL amountRequired
        const insuranceGoals = goalsData.goals ? goalsData.goals.filter(g => g.includeInInsurance === true) : [];
        const totalGoalValue = insuranceGoals.reduce((sum, g) => sum + (g.amountRequired || g.value || 0), 0);

        // Calculate comprehensive insurance corpus
        const corpus = Calculator.calculateInsuranceCorpus({
            householdExpenseExcludeSelf,
            yearsToProtect,
            inflationAdjustedReturn,
            outstandingLoans,
            totalGoalValue
        });

        // Get total assets from insurance page (if available) or use net worth
        const totalAssetValue = insuranceData.totalAssetValue || 0;
        const netInsuranceRequired = Math.max(0, corpus.totalCorpus - totalAssetValue);
        const coverageGap = Math.max(0, netInsuranceRequired - currentLifeCover);

        container.innerHTML = `
            <!-- Breakdown -->
            <div class="stats-grid" style="margin-bottom: var(--spacing-lg);">
                <div class="stat-card" style="background: rgba(255, 255, 255, 0.6);">
                    <div class="stat-label">Household Expense Provision</div>
                    <div class="stat-value" style="color: var(--primary-color);">${Utils.formatCurrency(corpus.householdExpenseProvision)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        ${yearsToProtect} years of support
                    </small>
                </div>
                
                <div class="stat-card" style="background: rgba(255, 255, 255, 0.6);">
                    <div class="stat-label">Loan Provision</div>
                    <div class="stat-value" style="color: var(--primary-color);">${Utils.formatCurrency(corpus.loanProvision)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        Outstanding liabilities
                    </small>
                </div>
                
                <div class="stat-card" style="background: rgba(255, 255, 255, 0.6);">
                    <div class="stat-label">Goal Provision</div>
                    <div class="stat-value" style="color: var(--primary-color);">${Utils.formatCurrency(corpus.goalProvision)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        ${insuranceGoals.length} goal(s) covered
                    </small>
                </div>
            </div>

            <!-- Total Corpus -->
            <div style="margin-bottom: var(--spacing-md); padding: var(--spacing-lg); background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); border-radius: 12px;">
                <div style="font-size: 1rem; color: rgba(255, 255, 255, 0.9); font-weight: 600; margin-bottom: 8px;">TOTAL INSURANCE CORPUS REQUIRED</div>
                <div style="font-size: 2rem; font-weight: 800; color: white;">${Utils.formatCurrency(corpus.totalCorpus)}</div>
            </div>

            <!-- Assets Deduction -->
            ${totalAssetValue > 0 ? `
                <div style="margin-bottom: var(--spacing-md); padding: var(--spacing-md); background: rgba(59, 130, 246, 0.1); border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div style="font-size: 0.875rem; color: var(--text-muted);">Less: Total Assets</div>
                        <div style="font-size: 1.25rem; font-weight: 700; color: var(--primary-color);">${Utils.formatCurrency(totalAssetValue)}</div>
                    </div>
                    <div style="font-size: 2rem; color: var(--text-muted);">−</div>
                </div>
            ` : ''}

            <!-- Net Insurance & Coverage Gap -->
            <div class="stats-grid">
                <div class="stat-card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%); border: 2px solid var(--success-color);">
                    <div class="stat-label">Net Insurance Required</div>
                    <div class="stat-value success">${Utils.formatCurrency(netInsuranceRequired)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        After deducting assets
                    </small>
                </div>
                
                <div class="stat-card">
                    <div class="stat-label">Current Life Cover</div>
                    <div class="stat-value ${currentLifeCover >= netInsuranceRequired ? 'success' : 'warning'}">
                        ${Utils.formatCurrency(currentLifeCover)}
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-label">Coverage Gap</div>
                    <div class="stat-value ${coverageGap === 0 ? 'success' : 'warning'}">
                        ${coverageGap === 0 && currentLifeCover > 0 ? '✓ Adequate' : Utils.formatCurrency(coverageGap)}
                    </div>
                </div>
            </div>
        `;
    },

    // Render retirement planning summary
    renderRetirementPlanning: function () {
        const container = document.getElementById('retirement-summary-container');
        if (!container) return;

        const retirementData = Storage.getRetirement();
        const budgetData = Storage.getBudget();
        const totalExpenses = Calculator.calculateTotalExpenses(budgetData);

        const currentAge = retirementData.currentAge || 30;
        const retirementAge = retirementData.retirementAge || 60;
        const lifeExpectancy = retirementData.lifeExpectancy || 85;

        if (!currentAge || !retirementAge) {
            container.innerHTML = `
                <div style="text-align: center; padding: var(--spacing-xl); color: var(--text-muted);">
                    <p>Complete the <a href="#retirement" style="color: var(--primary-color); text-decoration: none; font-weight: 600;">Retirement Planning page</a> to see your retirement summary.</p>
                </div>
            `;
            return;
        }

        const analysis = Calculator.calculateRetirementCorpus(retirementData, totalExpenses);
        const yearsToRetirement = retirementAge - currentAge;
        const yearsInRetirement = lifeExpectancy - retirementAge;

        container.innerHTML = `
            <div class="stats-grid" style="margin-bottom: var(--spacing-lg);">
                <div class="stat-card">
                    <div class="stat-label">Current Age</div>
                    <div class="stat-value">${currentAge} years</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-label">Retirement Age</div>
                    <div class="stat-value">${retirementAge} years</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-label">Years to Retirement</div>
                    <div class="stat-value" style="color: var(--warning-color);">${yearsToRetirement} years</div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-label">Retirement Duration</div>
                    <div class="stat-value">${yearsInRetirement} years</div>
                </div>
            </div>

            <div class="stats-grid" style="margin-bottom: var(--spacing-lg);">
                <div class="stat-card" style="background: rgba(99, 102, 241, 0.1);">
                    <div class="stat-label">Current Savings</div>
                    <div class="stat-value" style="color: var(--primary-color);">${Utils.formatCurrency(retirementData.currentSavings || 0)}</div>
                </div>
                
                <div class="stat-card" style="background: rgba(139, 92, 246, 0.1);">
                    <div class="stat-label">Future Value of Savings</div>
                    <div class="stat-value" style="color: var(--secondary-color);">${Utils.formatCurrency(analysis.futureValueOfSavings)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        @ ${retirementData.preRetirementReturn || 12}% return
                    </small>
                </div>
            </div>

            <div style="margin-bottom: var(--spacing-lg); padding: var(--spacing-lg); background: linear-gradient(135deg, rgba(249, 115, 22, 0.15) 0%, rgba(234, 88, 12, 0.15) 100%); border-radius: 12px; border: 2px solid var(--warning-color);">
                <div style="font-size: 1rem; color: var(--text-secondary); font-weight: 600; margin-bottom: 8px;">CORPUS REQUIRED AT RETIREMENT</div>
                <div style="font-size: 2.25rem; font-weight: 800; color: var(--warning-color);">${Utils.formatCurrency(analysis.corpusRequired)}</div>
                <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                    To sustain ₹${Utils.formatNumber(analysis.postRetirementExpense)}/month for ${yearsInRetirement} years
                </small>
            </div>

            <div class="stats-grid">
                <div class="stat-card" style="background: rgba(236, 72, 153, 0.1);">
                    <div class="stat-label">Balance to Achieve</div>
                    <div class="stat-value ${analysis.balanceCorpus > 0 ? 'warning' : 'success'}">
                        ${Utils.formatCurrency(analysis.balanceCorpus)}
                    </div>
                </div>
                
                <div class="stat-card" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(5, 150, 105, 0.15) 100%); border: 2px solid var(--success-color);">
                    <div class="stat-label">Monthly Investment Needed</div>
                    <div class="stat-value success">${Utils.formatCurrency(analysis.monthlyInvestmentNeeded)}</div>
                    <small style="color: var(--text-muted); font-size: 0.75rem; margin-top: 0.5rem; display: block;">
                        @ ${retirementData.preRetirementReturn || 12}% p.a. for ${yearsToRetirement} years
                    </small>
                </div>
            </div>
        `;
    },

    // Render goal planning analysis
    renderGoalPlanning: function () {
        const container = document.getElementById('goal-planning-container');
        if (!container) return;

        const goalsData = Storage.getGoals();
        const goals = goalsData.goals || [];
        const defaultInflation = goalsData.defaultInflation || 6;
        const defaultReturn = goalsData.defaultReturn || 12;

        if (goals.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: var(--spacing-xl); color: var(--text-muted);">
                    <p>No goals defined yet. Add goals in the <a href="#goals" style="color: var(--primary-color); text-decoration: none; font-weight: 600;">Goals page</a> to see planning analysis.</p>
                </div>
            `;
            return;
        }

        // Create goal items HTML
        let goalsHTML = '';
        goals.forEach((goal, index) => {
            // Extract goal data using the correct field names from goals.js
            const amountRequired = goal.amountRequired || goal.value || 0;
            const allocatedAmount = goal.allocatedAmount || 0;
            const balance = Math.max(0, amountRequired - allocatedAmount);
            const years = goal.years || 1;

            goalsHTML += `
                <div class="goal-planning-item" data-index="${index}" style="
                    padding: var(--spacing-lg);
                    background: rgba(255, 255, 255, 0.03);
                    border: 1px solid var(--border-color);
                    border-radius: var(--radius-lg);
                    margin-bottom: var(--spacing-md);
                ">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
                        <h4 style="color: var(--text-primary); font-size: var(--font-size-lg); font-weight: 700; margin: 0;">
                            ${goal.name || 'Goal ' + (index + 1)}
                        </h4>
                        <div style="color: var(--text-muted); font-size: var(--font-size-sm);">
                            ${years} ${years === 1 ? 'year' : 'years'}
                        </div>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md); margin-bottom: var(--spacing-md);">
                        <div class="input-group" style="margin: 0;">
                            <label style="font-size: var(--font-size-xs);">Inflation Rate (% p.a.)</label>
                            <input type="number" 
                                   class="goal-inflation-input" 
                                   data-index="${index}"
                                   min="0" 
                                   max="20" 
                                   step="0.5"
                                   value="${defaultInflation}"
                                   style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                        </div>
                        
                        <div class="input-group" style="margin: 0;">
                            <label style="font-size: var(--font-size-xs);">Expected Return (% p.a.)</label>
                            <input type="number" 
                                   class="goal-return-input" 
                                   data-index="${index}"
                                   min="0" 
                                   max="30" 
                                   step="0.5"
                                   value="${defaultReturn}"
                                   style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                        </div>
                    </div>
                    
                    <div class="goal-results" data-index="${index}" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: var(--spacing-md);">
                        <div style="text-align: center; padding: var(--spacing-md); background: rgba(99, 102, 241, 0.1); border-radius: var(--radius-md);">
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Amount Required</div>
                            <div style="font-size: var(--font-size-lg); font-weight: 700; color: var(--primary-color);">${Utils.formatCurrency(amountRequired)}</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--spacing-md); background: rgba(16, 185, 129, 0.1); border-radius: var(--radius-md);">
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Allocated Amount</div>
                            <div style="font-size: var(--font-size-lg); font-weight: 700; color: var(--success-color);">${Utils.formatCurrency(allocatedAmount)}</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--spacing-md); background: rgba(245, 158, 11, 0.1); border-radius: var(--radius-md);">
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Balance to Achieve</div>
                            <div class="balance-value" style="font-size: var(--font-size-lg); font-weight: 700; color: ${balance > 0 ? 'var(--warning-color)' : 'var(--success-color)'};">${Utils.formatCurrency(balance)}</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--spacing-md); background: rgba(139, 92, 246, 0.1); border-radius: var(--radius-md);">
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Future Value</div>
                            <div class="future-value" style="font-size: var(--font-size-lg); font-weight: 700; color: var(--secondary-color);">₹0</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--spacing-md); background: rgba(236, 72, 153, 0.1); border-radius: var(--radius-md);">
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Monthly SIP Required</div>
                            <div class="required-sip" style="font-size: var(--font-size-lg); font-weight: 700; color: var(--accent-color);">₹0</div>
                            <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--spacing-xs);">For balance amount</div>
                        </div>
                    </div>
                </div>
            `;
        });

        // Add totals section
        const totalsHTML = `
            <div id="goal-planning-totals" style="
                padding: var(--spacing-xl);
                background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(236, 72, 153, 0.15) 100%);
                border: 2px solid var(--primary-color);
                border-radius: var(--radius-xl);
                margin-top: var(--spacing-lg);
            ">
                <h4 style="color: var(--text-primary); font-size: var(--font-size-xl); font-weight: 700; margin-bottom: var(--spacing-lg); text-align: center;">
                    Total Summary
                </h4>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-lg);">
                    <div style="text-align: center;">
                        <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--spacing-sm);">Total Amount Required</div>
                        <div id="total-current-value" style="font-size: var(--font-size-3xl); font-weight: 900; color: var(--primary-color);">₹0</div>
                    </div>
                    
                    <div style="text-align: center;">
                        <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--spacing-sm);">Total Future Value (Balance)</div>
                        <div id="total-future-value" style="font-size: var(--font-size-3xl); font-weight: 900; color: var(--secondary-color);">₹0</div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--spacing-xs);">Inflation-adjusted balance</div>
                    </div>
                    
                    <div style="text-align: center;">
                        <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: var(--spacing-sm);">Total Monthly SIP Required</div>
                        <div id="total-monthly-sip" style="font-size: var(--font-size-3xl); font-weight: 900; color: var(--accent-color);">₹0/month</div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--spacing-xs);">To achieve balance</div>
                    </div>
                </div>
            </div>
        `;

        container.innerHTML = goalsHTML + totalsHTML;

        // Setup event listeners and initial calculations
        this.setupGoalPlanningListeners();
        this.calculateAllGoals();
    },

    // Setup event listeners for goal planning inputs
    setupGoalPlanningListeners: function () {
        const inflationInputs = document.querySelectorAll('.goal-inflation-input');
        const returnInputs = document.querySelectorAll('.goal-return-input');

        inflationInputs.forEach(input => {
            input.addEventListener('input', () => this.calculateAllGoals());
        });

        returnInputs.forEach(input => {
            input.addEventListener('input', () => this.calculateAllGoals());
        });
    },

    // Calculate all goals with current rates
    calculateAllGoals: function () {
        const goalsData = Storage.getGoals();
        const goals = goalsData.goals || [];

        if (goals.length === 0) return;

        let totalAmountRequired = 0;
        let totalAllocated = 0;
        let totalBalance = 0;
        let totalFutureValue = 0;
        let totalMonthlySIP = 0;

        goals.forEach((goal, index) => {
            const inflationInput = document.querySelector(`.goal-inflation-input[data-index="${index}"]`);
            const returnInput = document.querySelector(`.goal-return-input[data-index="${index}"]`);
            const resultsDiv = document.querySelector(`.goal-results[data-index="${index}"]`);

            if (!inflationInput || !returnInput || !resultsDiv) return;

            const inflation = parseFloat(inflationInput.value) || 6;
            const returnRate = parseFloat(returnInput.value) || 12;

            // Extract goal data using proper field names
            const amountRequired = goal.amountRequired || goal.value || 0;
            const allocatedAmount = goal.allocatedAmount || 0;
            const balance = Math.max(0, amountRequired - allocatedAmount);
            const years = goal.years || 1;

            // Calculate future value of the BALANCE (not the full amount)
            const futureValue = Calculator.calculateGoalFutureValue(
                balance,
                inflation,
                years
            );

            // Calculate required SIP for the BALANCE
            const requiredSIP = Calculator.calculateRequiredSIP(
                futureValue,
                returnRate,
                years
            );

            // Update display
            const futureValueElement = resultsDiv.querySelector('.future-value');
            const sipElement = resultsDiv.querySelector('.required-sip');

            if (futureValueElement) {
                futureValueElement.textContent = Utils.formatCurrency(futureValue);
            }
            if (sipElement) {
                sipElement.textContent = Utils.formatCurrency(requiredSIP);
            }

            // Add to totals
            totalAmountRequired += amountRequired;
            totalAllocated += allocatedAmount;
            totalBalance += balance;
            totalFutureValue += futureValue;
            totalMonthlySIP += requiredSIP;
        });

        // Update totals
        const totalCurrentElement = document.getElementById('total-current-value');
        const totalFutureElement = document.getElementById('total-future-value');
        const totalSIPElement = document.getElementById('total-monthly-sip');

        if (totalCurrentElement) {
            totalCurrentElement.textContent = Utils.formatCurrency(totalAmountRequired);
        }
        if (totalFutureElement) {
            totalFutureElement.textContent = Utils.formatCurrency(totalFutureValue);
        }
        if (totalSIPElement) {
            totalSIPElement.textContent = Utils.formatCurrency(totalMonthlySIP) + '/month';
        }
    },

    // Generate financial insights
    generateInsights: function (summary) {
        const insights = [];
        const budgetData = Storage.getBudget();
        const networthData = Storage.getNetworth();
        const goalsData = Storage.getGoals();
        const retirementData = Storage.getRetirement();

        // Calculate net worth
        const financialAssets = networthData.financialAssets || [];
        const physicalAssets = networthData.physicalAssets || [];
        const liabilities = networthData.liabilities || [];
        const totalAssets = financialAssets.reduce((sum, a) => sum + (Utils.parseCurrency(a.value) || 0), 0) +
            physicalAssets.reduce((sum, a) => sum + (Utils.parseCurrency(a.value) || 0), 0);
        const totalLiabilities = liabilities.reduce((sum, l) => sum + (Utils.parseCurrency(l.value) || 0), 0);
        const netWorth = totalAssets - totalLiabilities;

        // 1. Savings Rate Insight
        if (summary.totalIncome > 0) {
            if (summary.savingsRate < 20) {
                insights.push('⚠️ <strong>Low Savings Rate:</strong> You\'re saving ' +
                    summary.savingsRate.toFixed(1) + '% of your income (' + Utils.formatCurrency(summary.monthlySavings) +
                    '/month). Financial experts recommend at least 20-30%. Try reducing discretionary expenses.');
            } else if (summary.savingsRate >= 30) {
                insights.push('✅ <strong>Excellent Savings Rate:</strong> You\'re saving ' +
                    summary.savingsRate.toFixed(1) + '% (' + Utils.formatCurrency(summary.monthlySavings) +
                    '/month). This positions you well for wealth building and early retirement!');
            } else {
                insights.push('👍 <strong>Good Savings Rate:</strong> You\'re saving ' +
                    summary.savingsRate.toFixed(1) + '% (' + Utils.formatCurrency(summary.monthlySavings) +
                    '/month). Consider pushing towards 30% for accelerated wealth growth.');
            }
        }

        // 2. Net Worth Insight
        if (netWorth > 0) {
            const monthsOfExpenses = summary.totalExpenses > 0 ? (netWorth / summary.totalExpenses).toFixed(1) : 0;
            insights.push('💎 <strong>Net Worth:</strong> Your current net worth is ' + Utils.formatCurrency(netWorth) +
                ', representing approximately ' + monthsOfExpenses + ' months of expenses. ' +
                (monthsOfExpenses >= 36 ? 'Excellent financial cushion!' :
                    monthsOfExpenses >= 12 ? 'Good progress toward financial security.' :
                        'Focus on building this up for better financial stability.'));
        } else if (netWorth < 0) {
            insights.push('⚠️ <strong>Negative Net Worth:</strong> Your liabilities exceed your assets by ' +
                Utils.formatCurrency(Math.abs(netWorth)) + '. Prioritize debt reduction and building assets.');
        }

        // 3. Emergency Fund Insight
        const emergencyFund = summary.totalExpenses * 6;
        if (summary.totalExpenses > 0) {
            const currentLiquid = financialAssets
                .filter(a => a.category === 'Saving' || a.category === 'Debt')
                .reduce((sum, a) => sum + (Utils.parseCurrency(a.value) || 0), 0);

            const emergencyRatio = (currentLiquid / emergencyFund) * 100;
            if (emergencyRatio >= 100) {
                insights.push('✅ <strong>Emergency Fund:</strong> You have ' + Utils.formatCurrency(currentLiquid) +
                    ' in liquid assets, meeting the recommended 6-month emergency fund target!');
            } else {
                insights.push('💰 <strong>Emergency Fund Gap:</strong> Target: ' + Utils.formatCurrency(emergencyFund) +
                    ' (6 months of expenses). Current liquid assets: ' + Utils.formatCurrency(currentLiquid) +
                    '. Build up ' + Utils.formatCurrency(emergencyFund - currentLiquid) + ' more for financial security.');
            }
        }

        // 4. Insurance Coverage Insight
        const insuranceGap = summary.recommendedLifeCover - summary.currentLifeCover;
        if (summary.recommendedLifeCover > 0) {
            if (insuranceGap > 0) {
                const coverage = ((summary.currentLifeCover / summary.recommendedLifeCover) * 100).toFixed(1);
                insights.push('🛡️ <strong>Insurance Gap:</strong> You have ' + coverage + '% of recommended coverage. ' +
                    'Increase life insurance by ' + Utils.formatCurrency(insuranceGap) +
                    ' to adequately protect your family\'s financial future.');
            } else {
                insights.push('✅ <strong>Adequate Insurance:</strong> Your life insurance coverage of ' +
                    Utils.formatCurrency(summary.currentLifeCover) + ' meets or exceeds the recommended amount. Well done!');
            }
        }

        // 5. Goals Progress Insight
        const goals = goalsData.goals || [];
        if (goals.length > 0) {
            const totalGoalValue = goals.reduce((sum, g) => sum + (g.value || 0), 0);
            const goalsWithInsurance = goals.filter(g => g.includeInInsurance === true).length;

            insights.push('🎯 <strong>Financial Goals:</strong> You have ' + goals.length +
                ' active goal(s) totaling ' + Utils.formatCurrency(totalGoalValue) + '. ' +
                (goalsWithInsurance > 0 ? goalsWithInsurance + ' goal(s) are protected via insurance. ' : '') +
                'Review the SIP calculations above to ensure you\'re on track.');
        } else {
            insights.push('🎯 <strong>Set Financial Goals:</strong> Define specific goals (home, education, retirement) ' +
                'in the Goals page to create a roadmap for your wealth-building journey.');
        }

        // 6. Expense Management Insight
        const expenseEntries = Object.entries(summary.expenseBreakdown)
            .filter(([_, value]) => value > 0)
            .sort((a, b) => b[1] - a[1]);

        if (expenseEntries.length > 0) {
            const [category, amount] = expenseEntries[0];
            const percentage = ((amount / summary.totalExpenses) * 100).toFixed(1);
            insights.push('📊 <strong>Top Expense:</strong> ' + category + ' is your largest expense at ' +
                Utils.formatCurrency(amount) + '/month (' + percentage + '% of total). ' +
                (percentage > 40 ? 'Consider if this is optimized or if there are savings opportunities.' :
                    'This seems reasonable for your budget.'));
        }

        // 7. Housing Cost Ratio
        const rentEMI = Utils.parseCurrency(budgetData.rentEMI) || 0;
        if (rentEMI > 0 && summary.totalIncome > 0) {
            const housingRatio = (rentEMI / summary.totalIncome) * 100;
            if (housingRatio > 35) {
                insights.push('⚠️ <strong>High Housing Cost:</strong> Your rent/EMI is ' + housingRatio.toFixed(1) +
                    '% of income (' + Utils.formatCurrency(rentEMI) + '/month). ' +
                    'Ideal range is 25-30%. Consider ways to reduce housing costs or increase income.');
            } else if (housingRatio < 20) {
                insights.push('✅ <strong>Efficient Housing Cost:</strong> Your housing expense is only ' +
                    housingRatio.toFixed(1) + '% of income. This gives you flexibility to save and invest more!');
            }
        }

        // 8. Retirement Readiness
        const retirementAnalysis = Calculator.calculateRetirementCorpus(retirementData, summary.totalExpenses);
        if (retirementAnalysis && retirementAnalysis.corpusRequired > 0) {
            const currentAge = retirementData.currentAge || 30;
            const retirementAge = retirementData.retirementAge || 60;
            const yearsToRetirement = retirementAge - currentAge;

            if (yearsToRetirement > 0) {
                insights.push('🏖️ <strong>Retirement Planning:</strong> You need ' +
                    Utils.formatCurrency(retirementAnalysis.corpusRequired) + ' by age ' + retirementAge +
                    ' (' + yearsToRetirement + ' years). ' +
                    (retirementAnalysis.monthlyInvestmentNeeded ?
                        'Required monthly investment: ' + Utils.formatCurrency(retirementAnalysis.monthlyInvestmentNeeded) + '.' :
                        'Set your retirement goals to calculate required savings.'));
            }
        }

        // 9. Asset Allocation Insight
        if (totalAssets > 0) {
            const equityAssets = financialAssets
                .filter(a => a.category === 'Equity')
                .reduce((sum, a) => sum + (Utils.parseCurrency(a.value) || 0), 0);
            const equityPercent = ((equityAssets / totalAssets) * 100).toFixed(1);
            const currentAge = retirementData.currentAge || 30;

            if (equityPercent < 20 && currentAge < 40) {
                insights.push('📈 <strong>Asset Allocation:</strong> Only ' + equityPercent +
                    '% of your portfolio is in equity. Consider increasing equity exposure for long-term wealth creation.');
            } else if (equityPercent > 80 && currentAge > 50) {
                insights.push('⚖️ <strong>Asset Allocation:</strong> ' + equityPercent +
                    '% in equity might be aggressive for your age. Consider rebalancing toward debt/stable instruments.');
            }
        }

        // 10. Debt-to-Income Ratio
        if (totalLiabilities > 0 && summary.totalIncome > 0) {
            const monthlyDebtService = totalLiabilities * 0.01;
            const dti = (monthlyDebtService / summary.totalIncome) * 100;
            if (dti > 40) {
                insights.push('⚠️ <strong>High Debt Burden:</strong> Total liabilities: ' +
                    Utils.formatCurrency(totalLiabilities) + '. Focus on debt reduction to improve financial flexibility.');
            }
        }

        // Display insights
        const container = document.getElementById('financial-insights');
        if (container) {
            if (insights.length > 0) {
                container.innerHTML = '<ul style="list-style: none; padding: 0; margin: 0;">' +
                    insights.map(insight => '<li style="margin-bottom: var(--spacing-lg); padding-left: 1.5rem; text-indent: -1.5rem;">' +
                        insight + '</li>').join('') +
                    '</ul>';
            } else {
                container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Complete your profile across all pages to receive personalized insights.</p>';
            }
        }
    },

    // Print summary
    printSummary: function () {
        window.print();
    },

    // Download as PDF (simple implementation using print)
    downloadPDF: function () {
        Utils.showToast('Use your browser\'s Print function and select "Save as PDF"', 'info');
        setTimeout(() => {
            window.print();
        }, 1000);
    }
};
