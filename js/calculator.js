// Financial Calculator Module

const Calculator = {
    // Calculate total monthly income
    calculateTotalIncome: function (budgetData) {
        return (
            Utils.parseCurrency(budgetData.salaryIncome) +
            Utils.parseCurrency(budgetData.businessIncome) +
            Utils.parseCurrency(budgetData.rentalIncome) +
            Utils.parseCurrency(budgetData.interestDividends)
        );
    },

    // Calculate total monthly expenses
    calculateTotalExpenses: function (budgetData) {
        return (
            Utils.parseCurrency(budgetData.rentEMI) +
            Utils.parseCurrency(budgetData.foodGroceries) +
            Utils.parseCurrency(budgetData.transport) +
            Utils.parseCurrency(budgetData.utilities) +
            Utils.parseCurrency(budgetData.medical) +
            Utils.parseCurrency(budgetData.education) +
            Utils.parseCurrency(budgetData.entertainment) +
            Utils.parseCurrency(budgetData.other)
        );
    },

    // Calculate monthly savings
    calculateMonthlySavings: function (income, expenses) {
        return income - expenses;
    },

    // Calculate inflation-adjusted return rate
    // Formula: ((1 + return rate) / (1 + inflation rate)) - 1
    calculateInflationAdjustedReturn: function (returnRate, inflationRate) {
        const r = returnRate / 100;
        const i = inflationRate / 100;
        return ((1 + r) / (1 + i) - 1) * 100;
    },

    // Calculate present value of annuity (for household expenses)
    // PV = PMT × [(1 - (1 + r)^-n) / r]
    calculatePresentValueAnnuity: function (monthlyPayment, years, annualRate) {
        if (monthlyPayment === 0 || years === 0) return 0;

        const monthlyRate = annualRate / 100 / 12;
        const months = years * 12;

        if (monthlyRate === 0) {
            // If rate is 0, PV is simply payment × periods
            return monthlyPayment * months;
        }

        // PV formula for annuity
        const pv = monthlyPayment * ((1 - Math.pow(1 + monthlyRate, -months)) / monthlyRate);
        return pv;
    },

    // Calculate comprehensive insurance corpus
    // Based on: Household Expenses (PV) + Loans + Goals
    calculateInsuranceCorpus: function (insuranceData) {
        const {
            householdExpenseExcludeSelf = 0,
            yearsToProtect = 0,
            inflationAdjustedReturn = 0,
            outstandingLoans = 0,
            totalGoalValue = 0
        } = insuranceData;

        // 1. Calculate PV of household expenses
        const householdExpenseProvision = this.calculatePresentValueAnnuity(
            householdExpenseExcludeSelf,
            yearsToProtect,
            inflationAdjustedReturn
        );

        // 2. Provision for loans (direct value)
        const loanProvision = outstandingLoans;

        // 3. Provision for goals (direct value)
        const goalProvision = totalGoalValue;

        // 4. Total corpus required
        const totalCorpus = householdExpenseProvision + loanProvision + goalProvision;

        return {
            householdExpenseProvision,
            loanProvision,
            goalProvision,
            totalCorpus
        };
    },

    // Legacy method - kept for compatibility
    calculateRecommendedLifeCover: function (annualExpenses, liabilities = 0, dependents = 0, yearsToSupport = null) {
        // If years not specified, calculate based on dependents
        if (yearsToSupport === null) {
            if (dependents === 0) {
                yearsToSupport = 10;
            } else if (dependents === 1) {
                yearsToSupport = 15;
            } else if (dependents === 2) {
                yearsToSupport = 20;
            } else {
                yearsToSupport = 25;
            }
        }

        const expenseReplacement = annualExpenses * yearsToSupport;
        const totalCover = expenseReplacement + liabilities;

        return totalCover;
    },

    // Calculate expense breakdown by category
    getExpenseBreakdown: function (budgetData) {
        return {
            'Rent/EMI': Utils.parseCurrency(budgetData.rentEMI),
            'Food': Utils.parseCurrency(budgetData.foodGroceries),
            'Transport': Utils.parseCurrency(budgetData.transport),
            'Utilities': Utils.parseCurrency(budgetData.utilities),
            'Medical': Utils.parseCurrency(budgetData.medical),
            'Education': Utils.parseCurrency(budgetData.education),
            'Entertainment': Utils.parseCurrency(budgetData.entertainment),
            'Other': Utils.parseCurrency(budgetData.other)
        };
    },

    // Filter non-zero expenses for charts
    getActiveExpenseCategories: function (breakdown) {
        const filtered = {};
        Object.entries(breakdown).forEach(([key, value]) => {
            if (value > 0) {
                filtered[key] = value;
            }
        });
        return Object.keys(filtered).length > 0 ? filtered : { 'No Data': 1 };
    },

    // Calculate retirement corpus - Comprehensive Excel-based model
    calculateRetirementCorpus: function (retirementData, monthlyExpense) {
        const currentAge = parseInt(retirementData.currentAge) || 30;
        const retirementAge = parseInt(retirementData.retirementAge) || 60;
        const lifeExpectancy = parseInt(retirementData.lifeExpectancy) || 85;
        const currentSavings = Utils.parseCurrency(retirementData.currentSavings) || 0;
        const preRetirementReturn = parseFloat(retirementData.preRetirementReturn) || 12;
        const postRetirementReturn = parseFloat(retirementData.postRetirementReturn) || 8;
        const postRetirementInflation = parseFloat(retirementData.postRetirementInflation) || 6;

        const yearsToRetirement = Math.max(0, retirementAge - currentAge);
        const yearsInRetirement = Math.max(0, lifeExpectancy - retirementAge);

        // 1. Calculate Future Value of Current Savings
        const futureValueOfSavings = currentSavings * Math.pow(1 + (preRetirementReturn / 100), yearsToRetirement);

        // 2. Calculate Post-Retirement Monthly Expense (inflation-adjusted)
        const postRetirementExpense = monthlyExpense * Math.pow(1 + (postRetirementInflation / 100), yearsToRetirement);

        // 3. Calculate Inflation-Adjusted Return for post-retirement
        const inflationAdjustedReturn = this.calculateInflationAdjustedReturn(postRetirementReturn, postRetirementInflation);

        // 4. Calculate Corpus Required (PV of annuity for retirement years)
        const corpusRequired = this.calculatePresentValueAnnuity(
            postRetirementExpense,
            yearsInRetirement,
            inflationAdjustedReturn
        );

        // 5. Calculate Balance Corpus to Achieve
        const balanceCorpus = Math.max(0, corpusRequired - futureValueOfSavings);

        // 6. Calculate Monthly Investment Needed
        const monthlyInvestmentNeeded = this.calculateMonthlyInvestmentNeeded(
            balanceCorpus,
            preRetirementReturn,
            yearsToRetirement
        );

        return {
            futureValueOfSavings,
            postRetirementExpense,
            inflationAdjustedReturn,
            corpusRequired,
            balanceCorpus,
            monthlyInvestmentNeeded,
            yearsToRetirement,
            yearsInRetirement
        };
    },

    // Calculate monthly investment needed to reach a future value
    calculateMonthlyInvestmentNeeded: function (futureValue, annualReturn, years) {
        if (!futureValue || futureValue <= 0 || years <= 0) {
            return 0;
        }

        const monthlyReturn = annualReturn / 100 / 12;
        const months = years * 12;

        // Handle edge case where return is 0
        if (monthlyReturn === 0) {
            return futureValue / months;
        }

        // FV of Annuity formula rearranged to find PMT
        // FV = PMT × [((1 + r)^n - 1) / r]
        // PMT = FV / [((1 + r)^n - 1) / r]
        const fvFactor = (Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn;
        const monthlyPayment = futureValue / fvFactor;

        return monthlyPayment;
    },

    // Calculate Present Value of Annuity
    // Used to calculate retirement corpus needed
    calculatePresentValueAnnuity: function (monthlyPayment, years, annualReturn) {
        if (!monthlyPayment || monthlyPayment <= 0 || !years || years <= 0) {
            return 0;
        }

        const monthlyReturn = annualReturn / 100 / 12;
        const months = years * 12;

        // Handle edge case where return is 0
        if (monthlyReturn === 0) {
            return monthlyPayment * months;
        }

        // PV of Annuity formula: PV = PMT × [(1 - (1 + r)^-n) / r]
        const pvFactor = (1 - Math.pow(1 + monthlyReturn, -months)) / monthlyReturn;
        const presentValue = monthlyPayment * pvFactor;

        return presentValue;
    },

    // Calculate retirement income (legacy - kept for compatibility)
    calculateRetirementIncome: function (retirementData, corpus) {
        const retirementAge = parseInt(retirementData.retirementAge);
        const lifeExpectancy = parseInt(retirementData.lifeExpectancy);
        const monthsInRetirement = (lifeExpectancy - retirementAge) * 12;
        const inflation = parseFloat(retirementData.expectedInflation) / 100;
        const monthlyInflation = inflation / 12;

        const monthlyIncome = corpus * monthlyInflation /
            (1 - Math.pow(1 + monthlyInflation, -monthsInRetirement));

        return monthlyIncome;
    },

    // Calculate emergency fund
    calculateEmergencyFund: function (monthlyExpenses, months = 6) {
        return monthlyExpenses * months;
    },

    // Calculate savings rate
    calculateSavingsRate: function (savings, income) {
        if (income === 0) return 0;
        return (savings / income) * 100;
    },

    // Calculate debt-to-income ratio
    calculateDebtToIncome: function (monthlyDebt, monthlyIncome) {
        if (monthlyIncome === 0) return 0;
        return (monthlyDebt / monthlyIncome) * 100;
    },

    // Calculate goal progress
    calculateGoalProgress: function (currentAmount, targetAmount) {
        if (targetAmount === 0) return 0;
        return Math.min((currentAmount / targetAmount) * 100, 100);
    },

    // Calculate time to reach goal
    calculateTimeToGoal: function (currentAmount, targetAmount, monthlySavings, annualReturn = 8) {
        if (monthlySavings <= 0) return Infinity;

        const monthlyReturn = (annualReturn / 100) / 12;
        const remaining = targetAmount - currentAmount;

        if (remaining <= 0) return 0;

        const months = Math.log(1 + (remaining * monthlyReturn / monthlySavings)) /
            Math.log(1 + monthlyReturn);

        return Math.ceil(months);
    },

    // Calculate FIRE Number
    calculateFIRENumber: function (annualExpenses) {
        return annualExpenses * 25;
    },

    // Calculate FIRE Age
    calculateFIREAge: function (currentAge, currentSavings, monthlySavings, fireNumber, annualReturn = 12) {
        if (monthlySavings <= 0) {
            return null;
        }

        if (currentSavings >= fireNumber) {
            return currentAge;
        }

        const monthlyReturn = (annualReturn / 100) / 12;
        const remaining = fireNumber - currentSavings;

        let months = 0;
        try {
            const fvFactor = remaining / monthlySavings;
            months = Math.log(1 + (fvFactor * monthlyReturn)) / Math.log(1 + monthlyReturn);

            if (isNaN(months) || months > 1200 || months < 0) {
                return null;
            }
        } catch (error) {
            return null;
        }

        const years = Math.ceil(months / 12);
        const fireAge = currentAge + years;

        return fireAge;
    },

    // Generate summary data
    generateSummary: function () {
        const budgetData = Storage.getBudget();
        const insuranceData = Storage.getInsurance();
        const retirementData = Storage.getRetirement();

        const totalIncome = this.calculateTotalIncome(budgetData);
        const totalExpenses = this.calculateTotalExpenses(budgetData);
        const monthlySavings = this.calculateMonthlySavings(totalIncome, totalExpenses);
        const annualIncome = totalIncome * 12;
        const annualExpenses = totalExpenses * 12;

        // Insurance calculation
        const recommendedLifeCover = this.calculateRecommendedLifeCover(
            annualExpenses,
            Utils.parseCurrency(insuranceData.outstandingLoans || insuranceData.liabilities),
            parseInt(insuranceData.dependents) || 0
        );

        const retirementCorpus = this.calculateRetirementCorpus(retirementData, totalExpenses);
        const savingsRate = this.calculateSavingsRate(monthlySavings, totalIncome);
        const emergencyFund = this.calculateEmergencyFund(totalExpenses);

        // FIRE calculations
        const fireNumber = this.calculateFIRENumber(annualExpenses);
        const fireAge = this.calculateFIREAge(
            parseInt(retirementData.currentAge) || 30,
            Utils.parseCurrency(retirementData.currentSavings) || 0,
            monthlySavings,
            fireNumber,
            parseFloat(retirementData.expectedReturn) || 12
        );

        const expenseBreakdown = this.getExpenseBreakdown(budgetData);

        const summary = {
            totalIncome,
            totalExpenses,
            monthlySavings,
            annualIncome,
            annualExpenses,
            recommendedLifeCover,
            currentLifeCover: Utils.parseCurrency(insuranceData.currentLifeCover),
            retirementCorpus,
            savingsRate,
            emergencyFund,
            fireNumber,
            fireAge,
            expenseBreakdown,
            calculatedAt: new Date().toISOString()
        };

        Storage.saveSummary(summary);
        return summary;
    },

    // Calculate future value of a goal considering inflation
    // Formula: FV = PV × (1 + inflation)^years
    calculateGoalFutureValue: function (presentValue, inflationRate, years) {
        if (!presentValue || presentValue <= 0 || !years || years <= 0) {
            return presentValue || 0;
        }

        const inflationDecimal = inflationRate / 100;
        const futureValue = presentValue * Math.pow(1 + inflationDecimal, years);

        return futureValue;
    },

    // Calculate required monthly SIP to achieve a goal
    // Formula: SIP = FV / [((1 + r)^n - 1) / r] × (1 + r)
    // Where r = monthly return, n = total months
    calculateRequiredSIP: function (futureValue, returnRate, years) {
        if (!futureValue || futureValue <= 0 || !years || years <= 0) {
            return 0;
        }

        const monthlyReturn = returnRate / 100 / 12;
        const months = years * 12;

        // Handle edge case where return rate is 0
        if (monthlyReturn === 0) {
            return futureValue / months;
        }

        // Future Value of SIP formula rearranged to find SIP
        // FV = SIP × [((1 + r)^n - 1) / r] × (1 + r)
        const fvFactor = ((Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn) * (1 + monthlyReturn);
        const sip = futureValue / fvFactor;

        return sip;
    },

    // Calculate comprehensive goal planning analysis
    calculateGoalPlanningAnalysis: function (goals, defaultInflation = 6, defaultReturn = 12) {
        if (!goals || goals.length === 0) {
            return {
                goals: [],
                totalCurrentValue: 0,
                totalFutureValue: 0,
                totalMonthlySIP: 0
            };
        }

        const analysedGoals = goals.map(goal => {
            const inflation = goal.inflationRate !== undefined ? goal.inflationRate : defaultInflation;
            const returnRate = goal.returnRate !== undefined ? goal.returnRate : defaultReturn;

            const futureValue = this.calculateGoalFutureValue(
                goal.value || 0,
                inflation,
                goal.years || 1
            );

            const requiredSIP = this.calculateRequiredSIP(
                futureValue,
                returnRate,
                goal.years || 1
            );

            return {
                name: goal.name || 'Unnamed Goal',
                currentValue: goal.value || 0,
                years: goal.years || 1,
                inflationRate: inflation,
                returnRate: returnRate,
                futureValue: futureValue,
                requiredSIP: requiredSIP
            };
        });

        const totalCurrentValue = analysedGoals.reduce((sum, g) => sum + g.currentValue, 0);
        const totalFutureValue = analysedGoals.reduce((sum, g) => sum + g.futureValue, 0);
        const totalMonthlySIP = analysedGoals.reduce((sum, g) => sum + g.requiredSIP, 0);

        return {
            goals: analysedGoals,
            totalCurrentValue,
            totalFutureValue,
            totalMonthlySIP
        };
    }
};
