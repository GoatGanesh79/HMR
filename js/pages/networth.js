// Net Worth Page
console.log('NetworthPage script loaded');

const NetworthPage = {
    // Initialize networth page
    render: function () {
        try {
            console.log('NetworthPage.render called');
            const container = document.getElementById('page-networth');
            if (!container) return;

            const networthData = Storage.getNetworth();

            container.innerHTML = `
            <div class="dashboard-container">
                <div class="dashboard-header">
                    <h2>💰 Net Worth</h2>
                    <p>Track your assets, liabilities, and net worth</p>
                </div>

                <div class="progress-indicator">
                    <div class="progress-step completed" data-label="Budget" onclick="window.location.hash='#budget'" title="Budget">💰</div>
                    <div class="progress-line completed"></div>
                    <div class="progress-step active" data-label="Net Worth" onclick="window.location.hash='#networth'" title="Net Worth">🏛️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Goals" onclick="window.location.hash='#goals'" title="Goals">🎯</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Insurance" onclick="window.location.hash='#insurance'" title="Insurance">🛡️</div>
                    <div class="progress-line"></div>
                    <div class="progress-step" data-label="Retirement" onclick="window.location.hash='#retirement'" title="Retirement">🏖️</div>
                </div>

                <form id="networth-form">
                    <!-- Financial Assets -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📊 Financial Assets</h3>
                            <p>Mutual funds, stocks, bonds, FD, PF, PPF, savings, etc.</p>
                        </div>
                        
                        <div id="financial-assets-container">
                            <!-- Dynamic financial assets will be rendered here -->
                        </div>
                        
                        <button type="button" class="btn btn-secondary" onclick="NetworthPage.addFinancialAsset()">
                            ➕ Add Financial Asset
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: rgba(16, 185, 129, 0.1); border-radius: var(--radius-md);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: var(--text-primary);">Total Financial Assets:</strong>
                                <strong style="color: var(--success-color); font-size: var(--font-size-xl);" id="total-financial-assets">₹0</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Physical Assets -->
                    <div class="card">
                        <div class="card-header">
                            <h3>🏠 Physical Assets</h3>
                            <p>Real estate, gold, vehicles, etc.</p>
                        </div>
                        
                        <div id="physical-assets-container">
                            <!-- Dynamic physical assets will be rendered here -->
                        </div>
                        
                        <button type="button" class="btn btn-secondary" onclick="NetworthPage.addPhysicalAsset()">
                            ➕ Add Physical Asset
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: rgba(16, 185, 129, 0.1); border-radius: var(--radius-md);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: var(--text-primary);">Total Physical Assets:</strong>
                                <strong style="color: var(--success-color); font-size: var(--font-size-xl);" id="total-physical-assets">₹0</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Liabilities -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📉 Liabilities</h3>
                            <p>Loans, credit cards, and other liabilities</p>
                        </div>
                        
                        <div id="liabilities-container">
                            <!-- Dynamic liabilities will be rendered here -->
                        </div>
                        
                        <button type="button" class="btn btn-secondary" onclick="NetworthPage.addLiability()">
                            ➕ Add Liability
                        </button>
                        
                        <div style="margin-top: var(--spacing-lg); padding: var(--spacing-md); background: rgba(239, 68, 68, 0.1); border-radius: var(--radius-md);">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong style="color: var(--text-primary);">Total Liabilities:</strong>
                                <strong style="color: var(--error-color); font-size: var(--font-size-xl);" id="total-liabilities">₹0</strong>
                            </div>
                        </div>
                    </div>

                    <!-- Net Worth Summary -->
                    <div class="card" style="background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%); border-color: var(--success-color);">
                        <div class="card-header">
                            <h3>📈 Net Worth Summary</h3>
                        </div>
                        
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-label">Total Assets</div>
                                <div class="stat-value success" id="total-assets">₹0</div>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-label">Total Liabilities</div>
                                <div class="stat-value warning" id="total-liabilities-display">₹0</div>
                            </div>
                            
                            <div class="stat-card" style="grid-column: span 2;">
                                <div class="stat-label">Net Worth</div>
                                <div class="stat-value" id="net-worth" style="font-size: var(--font-size-4xl); color: var(--success-color);">₹0</div>
                            </div>
                        </div>
                    </div>

                    <!-- Financial Asset Allocation Details -->
                    <div class="card">
                        <div class="card-header">
                            <h3>📊 Financial Asset Allocation</h3>
                            <p>Detailed breakdown of your financial assets by category</p>
                        </div>
                        
                        <div id="financial-allocation-container" style="margin-top: var(--spacing-lg);">
                            <!-- Financial asset allocation will be rendered here -->
                        </div>
                    </div>

                    <!-- Asset Allocation -->
                    <div class="card">
                        <div class="card-header">
                            <h3>🎯 Overall Asset Allocation</h3>
                            <p>Financial vs Physical Assets</p>
                        </div>
                        
                        <div id="asset-allocation-container" style="margin-top: var(--spacing-lg);">
                            <!-- Asset allocation will be rendered here -->
                        </div>
                    </div>

                    <!-- Navigation -->
                    <div class="page-navigation">
                        <button type="button" class="btn btn-secondary" onclick="window.location.hash='#retirement'">
                            ← Back
                        </button>
                        <div class="nav-btn-group">
                            <button type="button" class="btn btn-secondary" onclick="NetworthPage.saveDraft()">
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
            this.renderFinancialAssets();
            this.renderPhysicalAssets();
            this.renderLiabilities();
            this.calculateNetworth();
        } catch (error) {
            console.error('Error in NetworthPage.render:', error);
            const container = document.getElementById('page-networth');
            if (container) {
                container.innerHTML = `<div class="error-message">Error loading page: ${error.message}</div>`;
            }
        }
    },

    // Setup event listeners
    setupEventListeners: function () {
        const form = document.getElementById('networth-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.saveAndContinue();
            });
        }
    },

    // Render financial assets
    renderFinancialAssets: function () {
        try {
            const container = document.getElementById('financial-assets-container');
            if (!container) return;

            const networthData = Storage.getNetworth();
            const assets = networthData.financialAssets || [];

            if (assets.length === 0) {
                container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: var(--spacing-lg);">No financial assets added yet. Click "Add Financial Asset" below.</p>';
                return;
            }

            const categories = ['Gold', 'Equity', 'Debt', 'Saving', 'Crypto'];

            let html = '';
            assets.forEach((asset, index) => {
                // Generate options HTML separately
                const optionsHtml = categories.map(cat => {
                    const isSelected = asset.category === cat ? 'selected' : '';
                    return `<option value="${cat}" ${isSelected}>${cat}</option>`;
                }).join('');

                html += `
                    <div class="asset-item" data-index="${index}" style="display: grid; grid-template-columns: 1fr 1fr 1fr auto; gap: var(--spacing-md); align-items: end; padding: var(--spacing-md); background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: var(--radius-md); margin-bottom: var(--spacing-md);">
                        <div class="input-group" style="margin: 0;">
                            <label style="font-size: var(--font-size-xs);">Category</label>
                            <select class="financial-asset-category" 
                                    data-index="${index}"
                                    style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary); cursor: pointer;">
                                <option value="">Select Category</option>
                                ${optionsHtml}
                            </select>
                        </div>

                        <div class="input-group" style="margin: 0;">
                            <label style="font-size: var(--font-size-xs);">Asset Name</label>
                            <input type="text" 
                                   class="financial-asset-name" 
                                   data-index="${index}"
                                   value="${asset.name || ''}"
                                   placeholder="e.g., Mutual Fund, Stocks, FD"
                                   style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                        </div>
                        
                        <div class="input-group" style="margin: 0;">
                            <label style="font-size: var(--font-size-xs);">Value (₹)</label>
                            <input type="text" 
                                   class="financial-asset-value" 
                                   data-index="${index}"
                                   value="${asset.value || ''}"
                                   placeholder="0"
                                   style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                        </div>
                        
                        <button type="button" 
                                onclick="NetworthPage.removeFinancialAsset(${index})"
                                style="margin-bottom: 0; padding: 10px 16px; background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">
                            🗑️ Remove
                        </button>
                    </div>
                `;
            });

            container.innerHTML = html;

            // Setup event listeners for inputs
            this.setupCategoryDropdowns('.financial-asset-category');
            this.setupNameInputs('.financial-asset-name');
            this.setupCurrencyFormatting('.financial-asset-value');
        } catch (error) {
            console.error('Error in renderFinancialAssets:', error);
        }
    },

    // Render physical assets
    renderPhysicalAssets: function () {
        const container = document.getElementById('physical-assets-container');
        if (!container) return;

        const networthData = Storage.getNetworth();
        const assets = networthData.physicalAssets || [];

        if (assets.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: var(--spacing-lg);">No physical assets added yet. Click "Add Physical Asset" below.</p>';
            return;
        }

        let html = '';
        assets.forEach((asset, index) => {
            html += `
                <div class="asset-item" data-index="${index}" style="display: grid; grid-template-columns: 1fr 1fr auto; gap: var(--spacing-md); align-items: center; padding: var(--spacing-md); background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: var(--radius-md); margin-bottom: var(--spacing-md);">
                    <div class="input-group" style="margin: 0;">
                        <label style="font-size: var(--font-size-xs);">Asset Name</label>
                        <input type="text" 
                               class="physical-asset-name" 
                               data-index="${index}"
                               value="${asset.name || ''}"
                               placeholder="e.g., House, Gold, Vehicle"
                               style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label style="font-size: var(--font-size-xs);">Value (₹)</label>
                        <input type="text" 
                               class="physical-asset-value" 
                               data-index="${index}"
                               value="${asset.value || ''}"
                               placeholder="0"
                               style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                    </div>
                    
                    <button type="button" 
                            onclick="NetworthPage.removePhysicalAsset(${index})"
                            style="align-self: flex-end; padding: 10px 16px; background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">
                        🗑️ Remove
                    </button>
                </div>
            `;
        });

        container.innerHTML = html;

        // Setup event listeners for inputs
        this.setupNameInputs('.physical-asset-name');
        this.setupCurrencyFormatting('.physical-asset-value');
    },

    // Render liabilities
    renderLiabilities: function () {
        const container = document.getElementById('liabilities-container');
        if (!container) return;

        const networthData = Storage.getNetworth();
        const liabilities = networthData.liabilities || [];

        if (liabilities.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: var(--spacing-lg);">No liabilities added yet. Click "Add Liability" below.</p>';
            return;
        }

        let html = '';
        liabilities.forEach((liability, index) => {
            html += `
                <div class="liability-item" data-index="${index}" style="display: grid; grid-template-columns: 1fr 1fr auto; gap: var(--spacing-md); align-items: center; padding: var(--spacing-md); background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-color); border-radius: var(--radius-md); margin-bottom: var(--spacing-md);">
                    <div class="input-group" style="margin: 0;">
                        <label style="font-size: var(--font-size-xs);">Liability Name</label>
                        <input type="text" 
                               class="liability-name" 
                               data-index="${index}"
                               value="${liability.name || ''}"
                               placeholder="e.g., Home Loan, Car Loan, Credit Card"
                               style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                    </div>
                    
                    <div class="input-group" style="margin: 0;">
                        <label style="font-size: var(--font-size-xs);">Amount (₹)</label>
                        <input type="text" 
                               class="liability-value" 
                               data-index="${index}"
                               value="${liability.value || ''}"
                               placeholder="0"
                               style="width: 100%; padding: var(--spacing-sm) var(--spacing-md); background: rgba(31, 41, 55, 0.5); border: 2px solid var(--border-color); border-radius: var(--radius-md); color: var(--text-primary);">
                    </div>
                    
                    <button type="button" 
                            onclick="NetworthPage.removeLiability(${index})"
                            style="align-self: flex-end; padding: 10px 16px; background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">
                        🗑️ Remove
                    </button>
                </div>
            `;
        });

        container.innerHTML = html;

        // Setup event listeners for inputs
        this.setupNameInputs('.liability-name');
        this.setupCurrencyFormatting('.liability-value');
    },

    // Setup category dropdown listeners
    setupCategoryDropdowns: function (selector) {
        const dropdowns = document.querySelectorAll(selector);
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('change', () => {
                this.saveDraft(true); // Auto-save on change
                this.calculateNetworth(); // Recalculate to update allocation
            });
        });
    },

    // Setup name input listeners
    setupNameInputs: function (selector) {
        const inputs = document.querySelectorAll(selector);
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.saveDraft(true); // Auto-save on blur
            });
        });
    },

    // Setup currency formatting for inputs
    setupCurrencyFormatting: function (selector) {
        const inputs = document.querySelectorAll(selector);
        inputs.forEach(input => {
            input.addEventListener('blur', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = Utils.formatNumber(value);
                }
                this.saveDraft(true); // Auto-save on blur
                this.calculateNetworth();
            });

            input.addEventListener('focus', (e) => {
                const value = Utils.parseCurrency(e.target.value);
                if (value > 0) {
                    e.target.value = value;
                }
            });

            input.addEventListener('input', () => {
                this.calculateNetworth();
            });
        });
    },

    // Add financial asset
    addFinancialAsset: function () {
        const networthData = Storage.getNetworth();
        networthData.financialAssets = networthData.financialAssets || [];
        networthData.financialAssets.push({ name: '', value: 0, category: '' });
        Storage.saveNetworth(networthData);
        this.renderFinancialAssets();
        this.calculateNetworth();
    },

    // Remove financial asset
    removeFinancialAsset: function (index) {
        const networthData = Storage.getNetworth();
        networthData.financialAssets.splice(index, 1);
        Storage.saveNetworth(networthData);
        this.renderFinancialAssets();
        this.calculateNetworth();
    },

    // Add physical asset
    addPhysicalAsset: function () {
        const networthData = Storage.getNetworth();
        networthData.physicalAssets = networthData.physicalAssets || [];
        networthData.physicalAssets.push({ name: '', value: 0 });
        Storage.saveNetworth(networthData);
        this.renderPhysicalAssets();
        this.calculateNetworth();
    },

    // Remove physical asset
    removePhysicalAsset: function (index) {
        const networthData = Storage.getNetworth();
        networthData.physicalAssets.splice(index, 1);
        Storage.saveNetworth(networthData);
        this.renderPhysicalAssets();
        this.calculateNetworth();
    },

    // Add liability
    addLiability: function () {
        const networthData = Storage.getNetworth();
        networthData.liabilities = networthData.liabilities || [];
        networthData.liabilities.push({ name: '', value: 0 });
        Storage.saveNetworth(networthData);
        this.renderLiabilities();
        this.calculateNetworth();
    },

    // Remove liability
    removeLiability: function (index) {
        const networthData = Storage.getNetworth();
        networthData.liabilities.splice(index, 1);
        Storage.saveNetworth(networthData);
        this.renderLiabilities();
        this.calculateNetworth();
    },

    // Calculate net worth
    calculateNetworth: function () {
        const data = this.collectData();

        // Calculate totals
        const totalFinancialAssets = data.financialAssets.reduce((sum, asset) => sum + (Utils.parseCurrency(asset.value) || 0), 0);
        const totalPhysicalAssets = data.physicalAssets.reduce((sum, asset) => sum + (Utils.parseCurrency(asset.value) || 0), 0);
        const totalAssets = totalFinancialAssets + totalPhysicalAssets;
        const totalLiabilities = data.liabilities.reduce((sum, liability) => sum + (Utils.parseCurrency(liability.value) || 0), 0);
        const netWorth = totalAssets - totalLiabilities;

        // Update displays
        const elTotalFin = document.getElementById('total-financial-assets');
        if (elTotalFin) elTotalFin.textContent = Utils.formatCurrency(totalFinancialAssets);

        const elTotalPhy = document.getElementById('total-physical-assets');
        if (elTotalPhy) elTotalPhy.textContent = Utils.formatCurrency(totalPhysicalAssets);

        const elTotalLiab = document.getElementById('total-liabilities');
        if (elTotalLiab) elTotalLiab.textContent = Utils.formatCurrency(totalLiabilities);

        const elTotalAssets = document.getElementById('total-assets');
        if (elTotalAssets) elTotalAssets.textContent = Utils.formatCurrency(totalAssets);

        const elTotalLiabDisp = document.getElementById('total-liabilities-display');
        if (elTotalLiabDisp) elTotalLiabDisp.textContent = Utils.formatCurrency(totalLiabilities);

        const elNetWorth = document.getElementById('net-worth');
        if (elNetWorth) elNetWorth.textContent = Utils.formatCurrency(netWorth);

        // Update asset allocation
        this.renderFinancialAllocation(data.financialAssets, totalFinancialAssets);
        this.renderAssetAllocation(totalFinancialAssets, totalPhysicalAssets, totalAssets);
    },

    // Render financial asset allocation breakdown by Category (Donut Chart)
    renderFinancialAllocation: function (financialAssets, totalFinancial) {
        const container = document.getElementById('financial-allocation-container');
        if (!container) return;

        if (!financialAssets || financialAssets.length === 0 || totalFinancial === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Add financial assets to see allocation breakdown</p>';
            return;
        }

        // Group by category
        const categoryTotals = {};
        const categories = ['Gold', 'Equity', 'Debt', 'Saving', 'Crypto', 'Uncategorized'];

        // Initialize totals
        categories.forEach(cat => categoryTotals[cat] = 0);

        // Sum up values
        financialAssets.forEach(asset => {
            const value = Utils.parseCurrency(asset.value);
            if (value > 0) {
                const category = asset.category || 'Uncategorized';
                if (categoryTotals[category] !== undefined) {
                    categoryTotals[category] += value;
                } else {
                    categoryTotals['Uncategorized'] += value;
                }
            }
        });

        // Filter out categories with 0 value
        const activeCategories = categories.filter(cat => categoryTotals[cat] > 0);

        if (activeCategories.length === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Add values to financial assets to see allocation</p>';
            return;
        }

        // Color mapping for categories
        const categoryColors = {
            'Gold': '#f59e0b',      // Amber
            'Equity': '#6366f1',    // Indigo
            'Debt': '#10b981',      // Emerald
            'Saving': '#3b82f6',    // Blue
            'Crypto': '#ef4444',    // Red
            'Uncategorized': '#6b7280' // Gray
        };

        // Create donut chart using SVG
        const size = 280;
        const strokeWidth = 50;
        const radius = (size - strokeWidth) / 2;
        const centerX = size / 2;
        const centerY = size / 2;
        let currentAngle = -90; // Start at top

        let svgPaths = '';
        activeCategories.forEach((cat, index) => {
            const value = categoryTotals[cat];
            const percentage = (value / totalFinancial) * 100;
            const angle = (percentage / 100) * 360;
            const color = categoryColors[cat] || categoryColors['Uncategorized'];

            // Calculate path for donut segment
            const startAngle = currentAngle * (Math.PI / 180);
            const endAngle = (currentAngle + angle) * (Math.PI / 180);

            const x1 = centerX + radius * Math.cos(startAngle);
            const y1 = centerY + radius * Math.sin(startAngle);
            const x2 = centerX + radius * Math.cos(endAngle);
            const y2 = centerY + radius * Math.sin(endAngle);

            const largeArc = angle > 180 ? 1 : 0;

            svgPaths += `
                <path d="M ${centerX},${centerY} L ${x1},${y1} A ${radius},${radius} 0 ${largeArc},1 ${x2},${y2} Z"
                      fill="${color}" 
                      stroke="white" 
                      stroke-width="2"
                      style="cursor: pointer; transition: opacity 0.3s;"
                      onmouseover="this.style.opacity='0.8'"
                      onmouseout="this.style.opacity='1'">
                    <title>${cat}: ${percentage.toFixed(1)}%</title>
                </path>
            `;

            currentAngle += angle;
        });

        // Build legend
        let legendHTML = '';
        activeCategories.forEach(cat => {
            const value = categoryTotals[cat];
            const percentage = ((value / totalFinancial) * 100).toFixed(1);
            const color = categoryColors[cat] || categoryColors['Uncategorized'];

            legendHTML += `
                <div style="display: flex; align-items: center; gap: var(--spacing-sm); padding: var(--spacing-sm); border-radius: var(--radius-sm); background: rgba(255,255,255,0.03);">
                    <div style="width: 16px; height: 16px; border-radius: 4px; background: ${color}; flex-shrink: 0;"></div>
                    <div style="flex: 1; min-width: 0;">
                        <div style="font-weight: 600; color: var(--text-primary); font-size: var(--font-size-sm);">${cat}</div>
                        <div style="font-size: var(--font-size-xs); color: var(--text-muted);">${Utils.formatCurrency(value)}</div>
                    </div>
                    <div style="font-weight: 700; color: ${color}; font-size: var(--font-size-lg); white-space: nowrap;">${percentage}%</div>
                </div>
            `;
        });

        container.innerHTML = `
            <div style="display: grid; grid-template-columns: 280px 1fr; gap: var(--spacing-xl); align-items: center;">
                <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="filter: drop-shadow(0 4px 12px rgba(0,0,0,0.15));">
                    ${svgPaths}
                    <circle cx="${centerX}" cy="${centerY}" r="${radius - strokeWidth}" fill="var(--bg-primary)" />
                    <text x="${centerX}" y="${centerY - 10}" text-anchor="middle" fill="var(--text-primary)" font-size="14" font-weight="600">Total</text>
                    <text x="${centerX}" y="${centerY + 15}" text-anchor="middle" fill="var(--success-color)" font-size="20" font-weight="800">${Utils.formatCurrency(totalFinancial)}</text>
                </svg>
                <div style="display: flex; flex-direction: column; gap: var(--spacing-sm);">
                    ${legendHTML}
                </div>
            </div>
        `;
    },

    // Render asset allocation (Pie Chart)
    renderAssetAllocation: function (financial, physical, total) {
        const container = document.getElementById('asset-allocation-container');
        if (!container || total === 0) {
            container.innerHTML = '<p style="color: var(--text-muted); text-align: center;">Add assets to see allocation breakdown</p>';
            return;
        }

        const financialPct = (financial / total) * 100;
        const physicalPct = (physical / total) * 100;

        // Create pie chart using SVG
        const size = 280;
        const radius = size / 2 - 10;
        const centerX = size / 2;
        const centerY = size / 2;

        // Calculate pie slices
        const financialAngle = (financialPct / 100) * 360;
        const financialRadians = (financialAngle - 90) * (Math.PI / 180);

        const financialX = centerX + radius * Math.cos(financialRadians);
        const financialY = centerY + radius * Math.sin(financialRadians);

        const largeArcFinancial = financialAngle > 180 ? 1 : 0;

        // Financial slice (starts at top, goes clockwise)
        const financialPath = `M ${centerX},${centerY} L ${centerX},${centerY - radius} A ${radius},${radius} 0 ${largeArcFinancial},1 ${financialX},${financialY} Z`;

        // Physical slice (the remaining portion)
        const physicalPath = `M ${centerX},${centerY} L ${financialX},${financialY} A ${radius},${radius} 0 ${1 - largeArcFinancial},1 ${centerX},${centerY - radius} Z`;

        container.innerHTML = `
            <div style="display: grid; grid-template-columns: 280px 1fr; gap: var(--spacing-xl); align-items: center;">
                <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="filter: drop-shadow(0 4px 12px rgba(0,0,0,0.15));">
                    <path d="${financialPath}" 
                          fill="#6366f1" 
                          stroke="white" 
                          stroke-width="3"
                          style="cursor: pointer; transition: opacity 0.3s;"
                          onmouseover="this.style.opacity='0.8'"
                          onmouseout="this.style.opacity='1'">
                        <title>Financial Assets: ${financialPct.toFixed(1)}%</title>
                    </path>
                    <path d="${physicalPath}" 
                          fill="#ec4899" 
                          stroke="white" 
                          stroke-width="3"
                          style="cursor: pointer; transition: opacity 0.3s;"
                          onmouseover="this.style.opacity='0.8'"
                          onmouseout="this.style.opacity='1'">
                        <title>Physical Assets: ${physicalPct.toFixed(1)}%</title>
                    </path>
                    <circle cx="${centerX}" cy="${centerY}" r="${radius * 0.5}" fill="var(--bg-primary)" />
                    <text x="${centerX}" y="${centerY - 10}" text-anchor="middle" fill="var(--text-primary)" font-size="14" font-weight="600">Total Assets</text>
                    <text x="${centerX}" y="${centerY + 15}" text-anchor="middle" fill="var(--success-color)" font-size="20" font-weight="800">${Utils.formatCurrency(total)}</text>
                </svg>
                <div style="display: flex; flex-direction: column; gap: var(--spacing-md);">
                    <div style="display: flex; align-items: center; gap: var(--spacing-md); padding: var(--spacing-lg); border-radius: var(--radius-lg); background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%); border: 2px solid #6366f1;">
                        <div style="width: 20px; height: 20px; border-radius: 4px; background: #6366f1; flex-shrink: 0;"></div>
                        <div style="flex: 1;">
                            <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: 4px;">Financial Assets</div>
                            <div style="font-size: var(--font-size-lg); font-weight: 700; color: var(--text-primary);">${Utils.formatCurrency(financial)}</div>
                        </div>
                        <div style="font-size: var(--font-size-3xl); font-weight: 900; color: #6366f1;">${financialPct.toFixed(1)}%</div>
                    </div>
                    <div style="display: flex; align-items: center; gap: var(--spacing-md); padding: var(--spacing-lg); border-radius: var(--radius-lg); background: linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%); border: 2px solid #ec4899;">
                        <div style="width: 20px; height: 20px; border-radius: 4px; background: #ec4899; flex-shrink: 0;"></div>
                        <div style="flex: 1;">
                            <div style="font-size: var(--font-size-sm); color: var(--text-secondary); margin-bottom: 4px;">Physical Assets</div>
                            <div style="font-size: var(--font-size-lg); font-weight: 700; color: var(--text-primary);">${Utils.formatCurrency(physical)}</div>
                        </div>
                        <div style="font-size: var(--font-size-3xl); font-weight: 900; color: #ec4899;">${physicalPct.toFixed(1)}%</div>
                    </div>
                </div>
            </div>
        `;
    },

    // Collect form data
    collectData: function () {
        const financialAssets = [];
        document.querySelectorAll('.financial-asset-name').forEach((input, index) => {
            const nameInput = input;
            const valueInput = document.querySelector(`.financial-asset-value[data-index="${index}"]`);
            const categoryInput = document.querySelector(`.financial-asset-category[data-index="${index}"]`);

            financialAssets.push({
                name: nameInput.value,
                value: valueInput.value,
                category: categoryInput ? categoryInput.value : ''
            });
        });

        const physicalAssets = [];
        document.querySelectorAll('.physical-asset-name').forEach((input, index) => {
            const nameInput = input;
            const valueInput = document.querySelector(`.physical-asset-value[data-index="${index}"]`);
            physicalAssets.push({
                name: nameInput.value,
                value: valueInput.value
            });
        });

        const liabilities = [];
        document.querySelectorAll('.liability-name').forEach((input, index) => {
            const nameInput = input;
            const valueInput = document.querySelector(`.liability-value[data-index="${index}"]`);
            liabilities.push({
                name: nameInput.value,
                value: valueInput.value
            });
        });

        return {
            financialAssets,
            physicalAssets,
            liabilities
        };
    },

    // Save draft
    saveDraft: function (silent = false) {
        const data = this.collectData();
        Storage.saveNetworth(data);

        if (!silent) {
            Utils.showToast('Net worth data saved!', 'success');
        }
    },

    // Save and continue
    saveAndContinue: function () {
        const data = this.collectData();
        Storage.saveNetworth(data);

        Calculator.generateSummary();
        Utils.showToast('Net worth saved! Continue to set your goals.', 'success');

        setTimeout(() => {
            window.location.hash = '#goals';
        }, 100);
    }
};
