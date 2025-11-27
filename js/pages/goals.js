// Goals Page - Financial Goals Planning

const GoalsPage = {
    goals: [],
    defaultInflation: 6, // Default inflation rate
    defaultReturn: 12,   // Default expected return

    render: function () {
        const container = document.getElementById('page-goals');
        if (!container) return;

        const goalsData = Storage.getGoals();

        container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>🎯 Financial Goals</h2>
                    <p>Set your short-term and long-term financial goals with detailed planning</p>
                </div>

                <div class="progress-indicator">
                    <div class="progress-step completed" data-label="Budget" onclick="window.location.hash='#budget'" title="Budget">💰</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step completed" data-label="Net Worth" onclick="window.location.hash='#networth'" title="Net Worth">🏛️</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step active" data-label="Goals" onclick="window.location.hash='#goals'" title="Goals">🎯</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Insurance" onclick="window.location.hash='#insurance'" title="Insurance">🛡️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Retirement" onclick="window.location.hash='#retirement'" title="Retirement">🏖️</div>
                </div>

                <form id="goals-form">
                    <!-- Assumptions Card -->
                    <div class="card" style="margin-bottom: var(--spacing-lg);">
                        <div class="card-header">
                            <h3>📊 Planning Assumptions</h3>
                            <p>Set default inflation and return rates for goal calculations</p>
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-md); padding: var(--spacing-lg);">
                            <div class="input-group">
                                <label>Expected Inflation Rate (%)</label>
                                <input type="number" id="default-inflation" value="6" min="0" max="20" step="0.1" style="width: 100%;">
                            </div>
                            <div class="input-group">
                                <label>Expected Investment Return (%)</label>
                                <input type="number" id="default-return" value="12" min="0" max="30" step="0.1" style="width: 100%;">
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-header">
                            <h3>💡 Your Financial Goals</h3>
                            <p>Plan your goals with comprehensive asset allocation and SIP planning</p>
                        </div>
                        
                        <div id="networth-summary" style="margin-bottom: var(--spacing-xl); padding: var(--spacing-lg); background: linear-gradient(135deg, rgba(99, 102, 241, 0.08) 0%, rgba(139, 92, 246, 0.08) 100%); border-radius: var(--radius-lg); border: 1px solid rgba(99, 102, 241, 0.2);"></div>
                        
                        <div id="goals-container"></div>
                        
                        <button type="button" id="add-goal-btn" class="btn btn-secondary" style="width: 100%; margin-top: var(--spacing-md);">
                            ➕ Add New Goal
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%); border-radius: 8px; border-left: 4px solid var(--success-color);">
                            <div style="font-size: 0.875rem; color: var(--text-muted);">Total Allocated Amount:</div>
                            <div id="total-goals-value" style="font-size: 1.5rem; font-weight: 700; color: var(--success-color); margin-top: 4px;">₹0</div>
                        </div>
                    </div>

                    <!-- Navigation -->
                    <div class="page-navigation">
                        <button type="button" class="btn btn-secondary" onclick="window.location.hash='#networth'">
                            ← Back
                        </button>
                        <div class="nav-btn-group">
                            <button type="button" class="btn btn-secondary" onclick="GoalsPage.saveDraft()">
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
        this.initializeGoals(goalsData);
    },

    initializeGoals: function (goalsData) {
        // Load assumptions
        this.defaultInflation = goalsData.defaultInflation || 6;
        this.defaultReturn = goalsData.defaultReturn || 12;

        this.goals = goalsData.goals || [
            { name: 'Emergency Fund', amountRequired: 0, years: 1, includeInInsurance: false, allocationPercentage: 0, allocatedAmount: 0 },
            { name: 'Home Purchase', amountRequired: 0, years: 5, includeInInsurance: false, allocationPercentage: 0, allocatedAmount: 0 },
            { name: 'Vehicle Purchase', amountRequired: 0, years: 3, includeInInsurance: false, allocationPercentage: 0, allocatedAmount: 0 }
        ];

        // Ensure existing goals have all required fields
        this.goals = this.goals.map(goal => ({
            name: goal.name || '',
            amountRequired: goal.amountRequired || goal.value || 0,
            years: goal.years || 1,
            includeInInsurance: goal.includeInInsurance || false,
            allocationPercentage: goal.allocationPercentage || 0,
            allocatedAmount: goal.allocatedAmount || 0
        }));

        if (this.goals.length === 0) {
            this.goals.push({ name: '', amountRequired: 0, years: 1, includeInInsurance: false, allocationPercentage: 0, allocatedAmount: 0 });
        }

        // Set assumption inputs
        const inflationInput = document.getElementById('default-inflation');
        const returnInput = document.getElementById('default-return');
        if (inflationInput) inflationInput.value = this.defaultInflation;
        if (returnInput) returnInput.value = this.defaultReturn;

        this.renderGoals();
        this.calculateAllocations();
        this.updateTotalValue();
        this.updateNetworthSummary();
    },

    renderGoals: function () {
        const container = document.getElementById('goals-container');
        if (!container) return;

        container.innerHTML = '';

        this.goals.forEach((goal, index) => {
            // Calculate all goal metrics
            const futureValue = this.calculateFutureValue(goal.amountRequired, goal.years);
            const balance = Math.max(0, goal.amountRequired - goal.allocatedAmount);
            const sipRequired = this.calculateRequiredSIP(balance, goal.years);

            const goalDiv = document.createElement('div');
            goalDiv.className = 'goal-item';
            goalDiv.style.cssText = `
                padding: var(--spacing-lg);
                background: rgba(255, 255, 255, 0.7);
                border-radius: 12px;
                margin-bottom: var(--spacing-lg);
                border: 2px solid rgba(99, 102, 241, 0.1);
                transition: all 0.3s ease;
            `;

            const canRemove = this.goals.length > 1;

            goalDiv.innerHTML = `
                <!-- Goal Header -->
                <div style="display: grid; grid-template-columns: 2fr 1fr 1.2fr 0.8fr auto; gap: var(--spacing-md); margin-bottom: var(--spacing-md); align-items: start;">
                    <div class="input-group" style="margin: 0;">
                        <label>Goal Name</label>
                        <input type="text" 
                               class="goal-name" 
                               data-index="${index}"
                               placeholder="e.g., Emergency Fund"
                               value="${goal.name || ''}"
                               style="width: 100%; font-weight: 600;">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label>Years to Goal</label>
                        <input type="number" 
                               class="goal-years" 
                               data-index="${index}"
                               placeholder="5"
                               min="1"
                               max="50"
                               value="${goal.years || 1}"
                               style="width: 100%;">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label>Amount Required (Today)</label>
                        <span class="input-prefix">₹</span>
                        <input type="text" 
                               class="goal-required with-prefix" 
                               data-index="${index}"
                               placeholder="0"
                               value="${goal.amountRequired > 0 ? Utils.formatNumber(goal.amountRequired) : ''}"
                               style="width: 100%;">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label>Include in Insurance</label>
                        <select class="goal-insurance" 
                                data-index="${index}"
                                style="width: 100%; padding: var(--spacing-md) 2.5rem var(--spacing-md) var(--spacing-md); appearance: none; background-image: url('data:image/svg+xml,%3csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3e%3cpath stroke=\'%236366f1\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'1.5\' d=\'M6 8l4 4 4-4\'/%3e%3c/svg%3e'); background-position: right 0.5rem center; background-repeat: no-repeat; background-size: 1.25em 1.25em;">
                            <option value="no" ${(!goal.includeInInsurance || goal.includeInInsurance === false) ? 'selected' : ''}>No</option>
                            <option value="yes" ${goal.includeInInsurance === true ? 'selected' : ''}>Yes</option>
                        </select>
                    </div>
                    
                    <button type="button" 
                            class="remove-goal-btn" 
                            data-index="${index}"
                            ${!canRemove ? 'disabled' : ''}
                            style="
                                margin-top: 28px;
                                padding: 10px 16px;
                                background: ${canRemove ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : '#ccc'};
                                color: white;
                                border: none;
                                border-radius: 8px;
                                cursor: ${canRemove ? 'pointer' : 'not-allowed'};
                                font-weight: 600;
                                transition: all 0.3s ease;
                                box-shadow: ${canRemove ? '0 2px 8px rgba(239, 68, 68, 0.3)' : 'none'};
                                opacity: ${canRemove ? '1' : '0.5'};
                            ">
                        🗑️
                    </button>
                </div>

                <!-- Allocation Section -->
                <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--spacing-md); margin-bottom: var(--spacing-md); padding: var(--spacing-md); background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%); border-radius: 8px;">
                    <div class="input-group" style="margin: 0;">
                        <label>Allocate from Assets (%)</label>
                        <input type="number" 
                               class="goal-allocation" 
                               data-index="${index}"
                               placeholder="0"
                               min="0"
                               max="100"
                               step="0.1"
                               value="${goal.allocationPercentage ? parseFloat(goal.allocationPercentage).toFixed(1) : ''}"
                               style="width: 100%;">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label>Allocated Amount</label>
                        <span class="input-prefix">₹</span>
                        <input type="text" 
                               class="goal-amount with-prefix" 
                               data-index="${index}"
                               placeholder="0"
                               value="${goal.allocatedAmount > 0 ? Utils.formatNumber(goal.allocatedAmount) : ''}"
                               style="width: 100%;">
                    </div>
                    
                    <div style="margin: 0;">
                        <label style="display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--text-secondary); margin-bottom: var(--spacing-xs);">Balance to Achieve</label>
                        <div style="padding: var(--spacing-md); background: white; border-radius: 8px; font-weight: 700; font-size: var(--font-size-lg); color: ${balance > 0 ? 'var(--warning-color)' : 'var(--success-color)'};">
                            ${Utils.formatCurrency(balance)}
                        </div>
                    </div>
                </div>

                <!-- Planning Section -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md); padding: var(--spacing-md); background: linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(5, 150, 105, 0.05) 100%); border-radius: 8px;">
                    <div>
                        <label style="display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--text-secondary); margin-bottom: var(--spacing-xs);">Future Value (Inflation Adjusted)</label>
                        <div style="padding: var(--spacing-md); background: white; border-radius: 8px; font-weight: 700; font-size: var(--font-size-lg); color: var(--info-color);">
                            ${Utils.formatCurrency(futureValue)}
                        </div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--spacing-xs);">
                            @ ${this.defaultInflation}% inflation for ${goal.years} years
                        </div>
                    </div>
                    
                    <div>
                        <label style="display: block; font-size: var(--font-size-sm); font-weight: 600; color: var(--text-secondary); margin-bottom: var(--spacing-xs);">Monthly SIP Required</label>
                        <div style="padding: var(--spacing-md); background: white; border-radius: 8px; font-weight: 700; font-size: var(--font-size-lg); color: var(--primary-color);">
                            ${Utils.formatCurrency(sipRequired)}
                        </div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-top: var(--spacing-xs);">
                            To achieve balance @ ${this.defaultReturn}% return
                        </div>
                    </div>
                </div>
            `;

            container.appendChild(goalDiv);
        });

        this.setupGoalEventListeners();
    },

    setupGoalEventListeners: function () {
        // Goal name inputs
        document.querySelectorAll('.goal-name').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.goals[index].name = e.target.value;
                this.saveDraft(true);
            });
        });

        // Amount Required inputs
        document.querySelectorAll('.goal-required').forEach(input => {
            // Format on blur
            input.addEventListener('blur', (e) => {
                const index = parseInt(e.target.dataset.index);
                const amount = Utils.parseCurrency(e.target.value);
                this.goals[index].amountRequired = amount;

                // Format the value
                if (amount > 0) {
                    e.target.value = Utils.formatNumber(amount);
                }

                this.renderGoals();
                this.saveDraft(true);
            });

            // Remove formatting on focus
            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        // Allocation percentage inputs
        document.querySelectorAll('.goal-allocation').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                const percentage = parseFloat(e.target.value) || 0;

                // Limit to 0-100
                const limitedPercentage = Math.max(0, Math.min(100, percentage));
                if (percentage !== limitedPercentage) {
                    e.target.value = limitedPercentage;
                }

                this.goals[index].allocationPercentage = limitedPercentage;
                this.calculateAllocations();
                this.updateNetworthSummary();
                this.renderGoals();
                this.saveDraft(true);
            });
        });

        // Allocated amount inputs (manual entry)
        document.querySelectorAll('.goal-amount').forEach(input => {
            // Format on blur
            input.addEventListener('blur', (e) => {
                const index = parseInt(e.target.dataset.index);
                const amount = Utils.parseCurrency(e.target.value);

                // Update the amount
                this.goals[index].allocatedAmount = amount;

                // Calculate the percentage based on amount (rounded to 1 decimal)
                const netWorth = this.getTotalNetWorth();
                if (netWorth > 0) {
                    const percentage = (amount / netWorth) * 100;
                    const roundedPercentage = Math.round(percentage * 10) / 10;
                    this.goals[index].allocationPercentage = Math.min(100, Math.max(0, roundedPercentage));
                } else {
                    this.goals[index].allocationPercentage = 0;
                }

                // Format the value
                if (amount > 0) {
                    e.target.value = Utils.formatNumber(amount);
                }

                this.updateNetworthSummary();
                this.renderGoals();
                this.saveDraft(true);
            });

            // Remove formatting on focus
            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });
        });

        // Goal years inputs
        document.querySelectorAll('.goal-years').forEach(input => {
            input.addEventListener('input', (e) => {
                const index = parseInt(e.target.dataset.index);
                const years = parseInt(e.target.value) || 1;
                this.goals[index].years = Math.max(1, Math.min(50, years));
                this.renderGoals();
                this.saveDraft(true);
            });
        });

        // Include in Insurance dropdown
        document.querySelectorAll('.goal-insurance').forEach(select => {
            select.addEventListener('change', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.goals[index].includeInInsurance = e.target.value === 'yes';
                this.saveDraft(true);
            });
        });

        // Remove goal buttons
        document.querySelectorAll('.remove-goal-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                this.removeGoal(index);
            });
        });

        // Add goal button
        const addBtn = document.getElementById('add-goal-btn');
        if (addBtn) {
            addBtn.onclick = () => this.addGoal();
        }
    },

    addGoal: function () {
        this.goals.push({ name: '', amountRequired: 0, years: 1, includeInInsurance: false, allocationPercentage: 0, allocatedAmount: 0 });
        this.renderGoals();
        this.updateTotalValue();
        this.updateNetworthSummary();

        const goalInputs = document.querySelectorAll('.goal-name');
        if (goalInputs.length > 0) {
            goalInputs[goalInputs.length - 1].focus();
        }
    },

    removeGoal: function (index) {
        if (this.goals.length > 1) {
            this.goals.splice(index, 1);
            this.renderGoals();
            this.updateTotalValue();
            this.saveDraft(true);
        }
    },

    updateTotalValue: function () {
        const totalValue = this.goals.reduce((total, goal) => total + (goal.value || 0), 0);
        const display = document.getElementById('total-goals-value');
        if (display) {
            display.textContent = Utils.formatCurrency(totalValue);
        }
    },

    setupEventListeners: function () {
        const form = document.getElementById('goals-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAndContinue();
            });
        }

        // Planning assumption inputs
        const inflationInput = document.getElementById('default-inflation');
        const returnInput = document.getElementById('default-return');

        if (inflationInput) {
            inflationInput.addEventListener('input', (e) => {
                this.defaultInflation = parseFloat(e.target.value) || 6;
                this.renderGoals();
                this.saveDraft(true);
            });
        }

        if (returnInput) {
            returnInput.addEventListener('input', (e) => {
                this.defaultReturn = parseFloat(e.target.value) || 12;
                this.renderGoals();
                this.saveDraft(true);
            });
        }

        // Auto-save
        const autoSave = Utils.debounce(() => {
            this.saveDraft(true);
        }, 2000);

        form.addEventListener('input', autoSave);
    },

    collectData: function () {
        return {
            goals: this.goals || [],
            defaultInflation: this.defaultInflation || 6,
            defaultReturn: this.defaultReturn || 12,
            totalGoalsValue: this.goals.reduce((total, goal) => total + (goal.allocatedAmount || 0), 0)
        };
    },

    saveDraft: function (silent = false) {
        const data = this.collectData();
        Storage.saveGoals(data);

        if (!silent) {
            Utils.showToast('Goals saved!', 'success');
        }
    },

    saveAndContinue: function () {
        const data = this.collectData();
        Storage.saveGoals(data);

        Utils.showToast('Goals saved successfully!', 'success');

        setTimeout(() => {
            window.location.hash = '#insurance';
        }, 500);
    },

    // Get total net worth from storage
    getTotalNetWorth: function () {
        const networthData = Storage.getNetworth();

        // Calculate financial assets total
        const financialTotal = (networthData.financialAssets || []).reduce((sum, asset) => {
            return sum + (Utils.parseCurrency(asset.value) || 0);
        }, 0);

        // Calculate physical assets total
        const physicalTotal = (networthData.physicalAssets || []).reduce((sum, asset) => {
            return sum + (Utils.parseCurrency(asset.value) || 0);
        }, 0);

        // Calculate liabilities total
        const liabilitiesTotal = (networthData.liabilities || []).reduce((sum, liability) => {
            return sum + (Utils.parseCurrency(liability.value) || 0);
        }, 0);

        return Math.max(0, (financialTotal + physicalTotal) - liabilitiesTotal);
    },

    // Calculate allocated amounts based on percentages
    calculateAllocations: function () {
        const netWorth = this.getTotalNetWorth();
        this.goals.forEach(goal => {
            goal.allocatedAmount = Math.round((netWorth * (goal.allocationPercentage || 0)) / 100);
            goal.value = goal.allocatedAmount; // Keep value in sync for calculations
        });
    },

    // Get total allocated percentage
    getTotalAllocatedPercentage: function () {
        return this.goals.reduce((sum, goal) => sum + (parseFloat(goal.allocationPercentage) || 0), 0);
    },

    // Update net worth summary display with asset breakdown
    updateNetworthSummary: function () {
        const summaryDiv = document.getElementById('networth-summary');
        if (!summaryDiv) return;

        const networthData = Storage.getNetworth();

        // Calculate financial assets by category
        const financialByCategory = {};
        let financialTotal = 0;
        (networthData.financialAssets || []).forEach(asset => {
            const value = Utils.parseCurrency(asset.value) || 0;
            const category = asset.category || 'Other';
            financialByCategory[category] = (financialByCategory[category] || 0) + value;
            financialTotal += value;
        });

        // Calculate physical assets by category
        const physicalByCategory = {};
        let physicalTotal = 0;
        (networthData.physicalAssets || []).forEach(asset => {
            const value = Utils.parseCurrency(asset.value) || 0;
            const category = asset.category || asset.name || 'Other';
            physicalByCategory[category] = (physicalByCategory[category] || 0) + value;
            physicalTotal += value;
        });

        // Calculate liabilities
        const liabilitiesTotal = (networthData.liabilities || []).reduce((sum, liability) => {
            return sum + (Utils.parseCurrency(liability.value) || 0);
        }, 0);

        const totalNetWorth = Math.max(0, (financialTotal + physicalTotal) - liabilitiesTotal);
        const totalAllocated = this.getTotalAllocatedPercentage();
        const remaining = Math.max(0, 100 - totalAllocated);
        const remainingAmount = Math.round((totalNetWorth * remaining) / 100);

        const statusColor = totalAllocated > 100 ? 'var(--error-color)' :
            totalAllocated === 100 ? 'var(--success-color)' :
                'var(--info-color)';

        // Build financial assets breakdown HTML
        const financialBreakdownHTML = Object.entries(financialByCategory).map(([category, value]) => {
            const percentage = financialTotal > 0 ? (value / financialTotal * 100).toFixed(1) : 0;
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-xs) 0; border-bottom: 1px solid rgba(0,0,0,0.05);">
                    <span style="font-size: var(--font-size-sm); color: var(--text-secondary);">${category}</span>
                    <div style="text-align: right;">
                        <div style="font-weight: 600; color: var(--text-primary);">${Utils.formatCurrency(value)}</div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted);">${percentage}%</div>
                    </div>
                </div>
            `;
        }).join('');

        // Build physical assets breakdown HTML
        const physicalBreakdownHTML = Object.entries(physicalByCategory).map(([category, value]) => {
            const percentage = physicalTotal > 0 ? (value / physicalTotal * 100).toFixed(1) : 0;
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--spacing-xs) 0; border-bottom: 1px solid rgba(0,0,0,0.05);">
                    <span style="font-size: var(--font-size-sm); color: var(--text-secondary);">${category}</span>
                    <div style="text-align: right;">
                        <div style="font-weight: 600; color: var(--text-primary);">${Utils.formatCurrency(value)}</div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted);">${percentage}%</div>
                    </div>
                </div>
            `;
        }).join('');

        summaryDiv.innerHTML = `
            <!-- Summary Header -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--spacing-md); margin-bottom: var(--spacing-lg);">
                <div>
                    <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Total Net Worth</div>
                    <div style="font-size: var(--font-size-2xl); font-weight: 800; color: var(--primary-color);">${Utils.formatCurrency(totalNetWorth)}</div>
                </div>
                <div>
                    <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Allocated</div>
                    <div style="font-size: var(--font-size-2xl); font-weight: 800; color: ${statusColor};">${totalAllocated.toFixed(1)}%</div>
                </div>
                <div>
                    <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Remaining</div>
                    <div style="font-size: var(--font-size-2xl); font-weight: 800; color: var(--text-secondary);">${remaining.toFixed(1)}%</div>
                </div>
                <div>
                    <div style="font-size: var(--font-size-xs); color: var(--text-muted); margin-bottom: var(--spacing-xs);">Remaining Amount</div>
                    <div style="font-size: var(--font-size-2xl); font-weight: 800; color: var(--text-secondary);">${Utils.formatCurrency(remainingAmount)}</div>
                </div>
            </div>

            <!-- Asset Breakdown -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: var(--spacing-lg);">
                <!-- Financial Assets -->
                <div style="background: white; padding: var(--spacing-md); border-radius: 8px; border: 1px solid rgba(99, 102, 241, 0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md); padding-bottom: var(--spacing-sm); border-bottom: 2px solid rgba(99, 102, 241, 0.3);">
                        <h4 style="margin: 0; color: var(--primary-color); font-size: var(--font-size-md);">💰 Financial Assets</h4>
                        <div style="font-weight: 700; color: var(--primary-color);">${Utils.formatCurrency(financialTotal)}</div>
                    </div>
                    ${financialBreakdownHTML || '<div style="color: var(--text-muted); font-size: var(--font-size-sm); text-align: center; padding: var(--spacing-md);">No financial assets</div>'}
                </div>

                <!-- Physical Assets -->
                <div style="background: white; padding: var(--spacing-md); border-radius: 8px; border: 1px solid rgba(139, 92, 246, 0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md); padding-bottom: var(--spacing-sm); border-bottom: 2px solid rgba(139, 92, 246, 0.3);">
                        <h4 style="margin: 0; color: var(--text-secondary); font-size: var(--font-size-md);">🏠 Physical Assets</h4>
                        <div style="font-weight: 700; color: var(--text-secondary);">${Utils.formatCurrency(physicalTotal)}</div>
                    </div>
                    ${physicalBreakdownHTML || '<div style="color: var(--text-muted); font-size: var(--font-size-sm); text-align: center; padding: var(--spacing-md);">No physical assets</div>'}
                </div>
            </div>

            ${totalAllocated > 100 ? '<div style="margin-top: var(--spacing-md); color: var(--error-color); font-weight: 600;">⚠️ Total allocation exceeds 100%</div>' : ''}
            ${totalAllocated === 100 ? '<div style="margin-top: var(--spacing-md); color: var(--success-color); font-weight: 600;">✅ Fully allocated!</div>' : ''}
        `;
    },

    // Calculate future value with inflation
    calculateFutureValue: function (presentValue, years) {
        if (!presentValue || !years) return 0;
        const inflationRate = this.defaultInflation / 100;
        return Math.round(presentValue * Math.pow(1 + inflationRate, years));
    },

    // Calculate required monthly SIP
    calculateRequiredSIP: function (futureValue, years) {
        if (!futureValue || !years || futureValue <= 0) return 0;

        const monthlyReturn = this.defaultReturn / 100 / 12;
        const months = years * 12;

        if (monthlyReturn === 0) {
            return Math.round(futureValue / months);
        }

        // SIP formula: FV = SIP × [(1 + r)^n - 1] / r × (1 + r)
        const denominator = (Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn * (1 + monthlyReturn);
        return Math.round(futureValue / denominator);
    }
};
