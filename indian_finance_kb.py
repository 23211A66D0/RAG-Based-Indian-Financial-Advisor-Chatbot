"""
Indian Finance Knowledge Base
Comprehensive financial knowledge tailored for Indian context
"""

import json
from typing import Dict, List

class IndianFinanceKnowledgeBase:
    """
    Specialized knowledge base for Indian financial context
    Including tax laws, investment options, and calculations specific to India
    """
    
    def __init__(self):
        self.documents = []
        self.calculators = {}
        self.statistics = {}
        self.load_indian_finance_knowledge()
        self.load_financial_statistics()
        self.setup_calculators()
    
    def load_financial_statistics(self):
        """Load important statistics about Indian financial literacy"""
        self.statistics = {
            "financial_literacy_rate": "27%",
            "youth_investment_rate": "23% of millennials invest in equity",
            "mutual_fund_investors": "14.2 crore (142 million) unique investors",
            "demat_accounts": "15.1 crore demat accounts as of 2024",
            "sip_accounts": "8.4 crore active SIP accounts",
            "average_savings_rate": "30% of income",
            "credit_card_users": "8.5 crore active credit cards",
            "insurance_penetration": "4.2% (life insurance)",
            "digital_payment_users": "35 crore UPI users",
            "student_loan_default": "7.5% default rate"
        }
    
    def load_indian_finance_knowledge(self):
        """Load comprehensive Indian finance knowledge"""
        self.documents = [
            # SIP and Mutual Funds
            {
                "id": "ind_sip_001",
                "category": "sip",
                "title": "SIP Investment in India",
                "content": """Systematic Investment Plan (SIP) is the most popular investment method in India.
                SIP allows investing fixed amounts regularly in mutual funds, starting from ₹500/month.
                Benefits: Rupee cost averaging, power of compounding, disciplined investing.
                Average returns: Large-cap funds (10-12%), Mid-cap funds (12-15%), Small-cap funds (15-18%).
                Tax benefit: ELSS funds provide ₹1.5 lakh deduction under Section 80C.
                Lock-in period: ELSS has 3 years, lowest among tax-saving instruments.
                Popular funds: Axis Bluechip, Mirae Asset Large Cap, Parag Parikh Flexi Cap.
                SIP calculators use formula: M = P × ({[1 + i]^n – 1} / i) × (1 + i)
                where M = Maturity amount, P = Monthly investment, i = Monthly rate of return, n = months.""",
                "metadata": {"importance": "critical", "user_segment": "beginners", "min_investment": "500"}
            },
            
            {
                "id": "ind_sip_002",
                "category": "sip_calculation",
                "title": "SIP Calculations for Indian Investors",
                "content": """SIP return calculations for common goals in India:
                ₹10 lakhs in 10 years: Need ₹5,000-6,000/month at 12% returns.
                ₹50 lakhs in 15 years: Need ₹10,500/month at 12% returns.
                ₹1 crore in 20 years: Need ₹10,000/month at 12% returns.
                Child education (₹25 lakhs in 15 years): Need ₹5,500/month at 12% returns.
                Marriage fund (₹15 lakhs in 10 years): Need ₹7,500/month at 12% returns.
                Step-up SIP: Increase SIP by 10% yearly to achieve goals faster.
                Top-up SIP: Add bonus amounts to accelerate wealth creation.
                For conservative investors: Consider debt funds (7-9% returns), need higher monthly investment.""",
                "metadata": {"calculation_type": "sip", "risk_adjusted": True}
            },
            
            # Fixed Deposits and Traditional Investments
            {
                "id": "ind_fd_001",
                "category": "fixed_deposit",
                "title": "Fixed Deposits vs Other Investments",
                "content": """Fixed Deposits (FD) are India's most trusted investment, but may not beat inflation.
                Current FD rates: SBI (6.5-7%), HDFC (7-7.25%), Small finance banks (8-9%).
                Senior citizens get 0.5% extra interest.
                Tax on FD: Interest taxed as per income slab (30% for high earners).
                Post-tax returns: 7% FD gives only 4.9% after 30% tax.
                FD vs SIP comparison: ₹1 lakh for 5 years - FD gives ₹1.4 lakhs, equity SIP gives ₹1.6-1.8 lakhs.
                When to choose FD: Emergency fund, short-term goals (<3 years), risk-averse investors.
                Tax-saving FD: 5-year lock-in, ₹1.5 lakh deduction under 80C.
                Corporate FDs offer higher returns (8-9%) but carry higher risk.""",
                "metadata": {"risk_level": "low", "liquidity": "low", "tax_efficiency": "poor"}
            },
            
            # Tax Planning
            {
                "id": "ind_tax_001",
                "category": "tax_planning",
                "title": "Tax Saving for Indian Salaried Employees",
                "content": """Indian tax slabs (New regime FY 2024-25):
                ₹0-3 lakhs: Nil tax
                ₹3-7 lakhs: 5% (₹15,000 rebate available)
                ₹7-10 lakhs: 10%
                ₹10-12 lakhs: 15%
                ₹12-15 lakhs: 20%
                Above ₹15 lakhs: 30%
                
                Old regime with deductions:
                Section 80C: ₹1.5 lakh (ELSS, PPF, EPF, NSC, life insurance)
                Section 80D: ₹25,000-₹1 lakh (health insurance)
                Section 80E: Education loan interest
                Section 80TTA: ₹10,000 savings interest
                HRA exemption: Minimum of (actual HRA, 50% salary, rent-10% salary)
                
                Smart tax planning: Maximize 80C with ELSS (best returns), claim all eligible deductions,
                Use NPS for additional ₹50,000 deduction, optimize HRA claims.""",
                "metadata": {"applicable_to": "salaried", "savings_potential": "high"}
            },
            
            # Student and Youth Finance
            {
                "id": "ind_student_001",
                "category": "student_finance",
                "title": "Financial Planning for Indian Students",
                "content": """Financial guide for Indian students and young professionals:
                With ₹3,000-5,000 stipend: Save 20% (₹600-1,000), start small SIP of ₹500.
                First salary (₹25,000): 50% needs, 30% wants, 20% savings (₹5,000).
                Build emergency fund: 3 months expenses (₹50,000-75,000).
                Avoid credit card debt: 36-42% annual interest rates.
                Education loans: Interest rates 7-11%, tax benefit under 80E.
                
                Smart money moves for students:
                1. Open zero-balance savings account (Kotak 811, HDFC DigiSave)
                2. Start ₹500 SIP in index fund (Nifty 50, Sensex)
                3. Use UPI for tracking expenses
                4. Avoid personal loans, payday loans
                5. Learn about compound interest - ₹1,000/month from age 20 = ₹1 crore at 60
                
                Free resources: Varsity by Zerodha, ET Money app, Groww academy.""",
                "metadata": {"target_age": "18-25", "min_income": "0-50000"}
            },
            
            # Gold and Real Estate
            {
                "id": "ind_gold_001",
                "category": "gold_investment",
                "title": "Gold Investment in Indian Context",
                "content": """Gold is culturally significant but understand investment aspects:
                Physical gold: Making charges (8-25%), storage risk, no regular income.
                Digital gold: No making charges, start from ₹1, stored in secured vaults.
                Gold ETFs: Trade like stocks, expense ratio 0.5-1%, better for large amounts.
                Sovereign Gold Bonds (SGB): 2.5% annual interest, tax-free on maturity, issued by RBI.
                
                Gold returns: 10-year CAGR ~8-10%, hedge against inflation.
                When to buy gold: 10-15% portfolio allocation, during market corrections.
                
                SGB is best for long-term (8 years), Gold ETF for trading, physical for consumption.
                Gold loan: Quick liquidity at 7-11% interest, up to 75% of gold value.
                
                Avoid: Buying jewelry as investment, gold schemes from jewelers (hidden charges).""",
                "metadata": {"cultural_significance": "high", "investment_grade": "moderate"}
            },
            
            # PPF and Government Schemes
            {
                "id": "ind_ppf_001",
                "category": "government_schemes",
                "title": "PPF and Government Savings Schemes",
                "content": """Public Provident Fund (PPF) - India's favorite safe investment:
                Current interest: 7.1% (Q3 FY 2024-25), tax-free returns.
                Investment: Min ₹500, Max ₹1.5 lakh per year.
                Lock-in: 15 years, partial withdrawal from 7th year.
                Loan facility: 3rd to 6th year.
                
                Other government schemes:
                Sukanya Samriddhi (Girl child): 8% interest, 21-year maturity.
                Senior Citizen Savings Scheme: 8.2% interest, ₹30 lakh limit.
                National Savings Certificate (NSC): 7.7% interest, 5-year lock-in.
                Kisan Vikas Patra: 7.5% interest, doubles in 9.5 years.
                Atal Pension Yojana: Guaranteed pension ₹1,000-5,000/month.
                
                PPF vs ELSS: PPF safer but lower returns (7% vs 12-15%), ELSS has shorter lock-in (3 vs 15 years).""",
                "metadata": {"safety": "highest", "government_backed": True}
            },
            
            # NPS and Retirement
            {
                "id": "ind_nps_001",
                "category": "retirement",
                "title": "NPS and Retirement Planning for Indians",
                "content": """National Pension System (NPS) - Best for retirement planning:
                Returns: 9-12% historical average.
                Tax benefit: ₹2 lakh total (₹1.5 lakh 80C + ₹50,000 80CCD).
                Investment choice: Active (choose equity/debt mix) or Auto (age-based).
                
                Retirement corpus calculation:
                25-year-old needs ₹5,000/month to accumulate ₹1 crore by 60.
                35-year-old needs ₹15,000/month for ₹1 crore by 60.
                
                Early retirement (FIRE): Save 50% income, invest in equity, achieve 25x annual expenses.
                
                Retirement mistakes to avoid:
                1. Starting late (costs 3x more if you start at 40 vs 25)
                2. Only depending on EPF (average corpus ₹15-20 lakhs insufficient)
                3. Not factoring 6% inflation
                4. Ignoring health insurance (medical costs rise 15% annually)
                
                Ideal retirement portfolio: 40% EPF, 30% NPS, 20% equity MF, 10% debt funds.""",
                "metadata": {"importance": "critical", "tax_benefit": "highest"}
            },
            
            # Insurance
            {
                "id": "ind_insurance_001",
                "category": "insurance",
                "title": "Insurance Planning for Indians",
                "content": """Insurance is protection, not investment. Key principles:
                
                Term Life Insurance: 
                - Coverage needed: 10-15x annual income
                - ₹1 crore cover costs ₹8,000-12,000/year for 30-year-old
                - Buy early - premiums double every 10 years of age
                - Avoid: ULIP, endowment, money-back plans (low returns 4-6%)
                
                Health Insurance:
                - Minimum ₹10 lakh family floater, ideally ₹25-50 lakhs
                - Costs: ₹15,000-25,000/year for family of 4
                - Super top-up: Additional ₹50 lakh for ₹5,000-8,000
                - Corporate insurance insufficient, need personal policy
                
                Rules of thumb:
                - Life insurance: Only if you have dependents
                - Health insurance: Mandatory for everyone
                - Never mix insurance with investment
                - Claim settlement ratio > 95% insurers only
                
                Avoid: Investment-linked insurance, child plans with low returns.""",
                "metadata": {"priority": "essential", "separate_from_investment": True}
            },
            
            # Debt Management
            {
                "id": "ind_debt_001",
                "category": "debt_management",
                "title": "Managing Debt in India",
                "content": """Understanding and managing debt priorities:
                
                Debt interest rates in India:
                - Credit card: 36-42% p.a. (HIGHEST - PAY FIRST)
                - Personal loan: 10-24% p.a.
                - Car loan: 7-12% p.a.
                - Education loan: 7-11% p.a. (tax benefit available)
                - Home loan: 8.5-10% p.a. (tax benefit up to ₹2 lakh)
                
                Debt repayment strategy:
                1. List all debts by interest rate
                2. Pay minimum on all, extra on highest rate
                3. Credit card debt emergency - consider personal loan at lower rate
                4. Never take loan for consumption/lifestyle
                
                Good debt vs Bad debt:
                Good: Education loan (increases earning), home loan (appreciating asset)
                Bad: Credit card, personal loan for vacation, car loan for luxury car
                
                Thumb rule: EMIs should not exceed 40% of income.
                Emergency: If EMI > 50% income, need immediate debt restructuring.""",
                "metadata": {"urgency": "high", "impact": "critical"}
            },
            
            # Digital Finance
            {
                "id": "ind_digital_001",
                "category": "digital_finance",
                "title": "Digital Finance Tools for Indians",
                "content": """Leveraging technology for better financial management:
                
                Essential apps for Indians:
                1. Investment: Groww, Zerodha, ET Money (compare and choose one)
                2. Expense tracking: Walnut, Money Lover, ET Money
                3. Tax filing: ClearTax, Quicko
                4. Credit score: CRED, Paytm (check monthly free)
                
                UPI and Digital Payments:
                - Set transaction limits for security
                - Use UPI for all transactions to track spending
                - Link to budgeting apps for automatic categorization
                
                Robo-advisors in India:
                - Scripbox, ET Money, Goalwise
                - Good for beginners, charge 0.5-1% fees
                - Better than traditional advisors charging 2-3%
                
                Safety tips:
                - Never share OTP, UPI PIN
                - Enable app lock, transaction notifications
                - Verify URLs before entering sensitive data
                - Avoid investing through Instagram/WhatsApp tips""",
                "metadata": {"tech_savvy_required": "basic", "cost": "mostly_free"}
            },
            
            # Market Awareness
            {
                "id": "ind_market_001",
                "category": "market_education",
                "title": "Understanding Indian Stock Market",
                "content": """Indian stock market basics for beginners:
                
                Key indices:
                - Sensex: Top 30 companies, represents 45% of market cap
                - Nifty 50: Top 50 companies, more diversified
                - Nifty Next 50: Next 50 large companies, higher growth potential
                
                Market timings: 9:15 AM - 3:30 PM (Pre-open 9:00-9:15 AM)
                
                Investment approaches:
                1. Direct stocks: Need research, higher risk, start with blue-chips
                2. Mutual funds: Professional management, diversified, good for beginners
                3. ETFs: Low cost (0.1-0.5%), instant diversification, trade like stocks
                
                Common mistakes:
                - Trading without knowledge (90% lose money)
                - Following tips (99% are scams)
                - Panic selling during corrections
                - Not staying invested (missing best days reduces returns by 50%)
                
                Start with index funds (Nifty 50, Sensex), graduate to active funds/stocks.""",
                "metadata": {"complexity": "medium", "starter_friendly": True}
            }
        ]
    
    def setup_calculators(self):
        """Setup Indian-specific financial calculators"""
        self.calculators = {
            "sip": self.calculate_sip,
            "sip_required": self.calculate_sip_required,
            "tax": self.calculate_tax,
            "emi": self.calculate_emi,
            "retirement": self.calculate_retirement_corpus,
            "emergency_fund": self.calculate_emergency_fund,
            "insurance_need": self.calculate_insurance_need
        }
    
    def calculate_sip(self, monthly_amount: float, years: int, annual_return: float = 12) -> Dict:
        """Calculate SIP maturity amount"""
        months = years * 12
        monthly_return = annual_return / (12 * 100)
        
        if monthly_return > 0:
            maturity = monthly_amount * ((1 + monthly_return) ** months - 1) / monthly_return * (1 + monthly_return)
        else:
            maturity = monthly_amount * months
        
        total_investment = monthly_amount * months
        returns = maturity - total_investment
        
        return {
            "monthly_investment": f"₹{monthly_amount:,.0f}",
            "total_investment": f"₹{total_investment:,.0f}",
            "expected_returns": f"₹{returns:,.0f}",
            "maturity_amount": f"₹{maturity:,.0f}",
            "years": years,
            "assumed_return": f"{annual_return}%"
        }
    
    def calculate_sip_required(self, target_amount: float, years: int, annual_return: float = 12) -> Dict:
        """Calculate required SIP for target amount"""
        months = years * 12
        monthly_return = annual_return / (12 * 100)
        
        if monthly_return > 0:
            # Using SIP formula rearranged to find P
            monthly_sip = (target_amount * monthly_return) / (((1 + monthly_return) ** months - 1) * (1 + monthly_return))
        else:
            monthly_sip = target_amount / months
        
        total_investment = monthly_sip * months
        
        # Provide risk-adjusted recommendations
        conservative_return = 8
        moderate_return = 12
        aggressive_return = 15
        
        conservative_sip = (target_amount * (conservative_return/1200)) / (((1 + conservative_return/1200) ** months - 1) * (1 + conservative_return/1200))
        moderate_sip = monthly_sip
        aggressive_sip = (target_amount * (aggressive_return/1200)) / (((1 + aggressive_return/1200) ** months - 1) * (1 + aggressive_return/1200))
        
        return {
            "target_amount": f"₹{target_amount:,.0f}",
            "years": years,
            "monthly_sip_required": f"₹{monthly_sip:,.0f}",
            "total_investment": f"₹{total_investment:,.0f}",
            "assumed_return": f"{annual_return}%",
            "risk_adjusted_options": {
                "conservative": {
                    "monthly_sip": f"₹{conservative_sip:,.0f}",
                    "return": "8%",
                    "investment_type": "Debt funds, FD, PPF mix"
                },
                "moderate": {
                    "monthly_sip": f"₹{moderate_sip:,.0f}",
                    "return": "12%",
                    "investment_type": "Balanced funds, Large-cap equity"
                },
                "aggressive": {
                    "monthly_sip": f"₹{aggressive_sip:,.0f}",
                    "return": "15%",
                    "investment_type": "Mid-cap, Small-cap equity funds"
                }
            }
        }
    
    def calculate_tax(self, annual_income: float, regime: str = "new") -> Dict:
        """Calculate Indian income tax"""
        tax = 0
        
        if regime == "new":
            # New tax regime (FY 2024-25)
            if annual_income <= 300000:
                tax = 0
            elif annual_income <= 700000:
                tax = (annual_income - 300000) * 0.05
                if annual_income <= 750000:  # Rebate under 87A
                    tax = 0
            elif annual_income <= 1000000:
                tax = 20000 + (annual_income - 700000) * 0.10
            elif annual_income <= 1200000:
                tax = 50000 + (annual_income - 1000000) * 0.15
            elif annual_income <= 1500000:
                tax = 80000 + (annual_income - 1200000) * 0.20
            else:
                tax = 140000 + (annual_income - 1500000) * 0.30
        else:
            # Old regime with standard deduction
            taxable_income = max(0, annual_income - 50000)  # Standard deduction
            
            if taxable_income <= 250000:
                tax = 0
            elif taxable_income <= 500000:
                tax = (taxable_income - 250000) * 0.05
            elif taxable_income <= 1000000:
                tax = 12500 + (taxable_income - 500000) * 0.20
            else:
                tax = 112500 + (taxable_income - 1000000) * 0.30
        
        # Add cess
        if tax > 0:
            cess = tax * 0.04
            total_tax = tax + cess
        else:
            total_tax = 0
            cess = 0
        
        take_home = annual_income - total_tax
        monthly_take_home = take_home / 12
        
        return {
            "annual_income": f"₹{annual_income:,.0f}",
            "regime": regime,
            "tax_before_cess": f"₹{tax:,.0f}",
            "cess": f"₹{cess:,.0f}",
            "total_tax": f"₹{total_tax:,.0f}",
            "take_home_annual": f"₹{take_home:,.0f}",
            "take_home_monthly": f"₹{monthly_take_home:,.0f}",
            "effective_tax_rate": f"{(total_tax/annual_income*100):.1f}%"
        }
    
    def calculate_emi(self, principal: float, annual_rate: float, tenure_months: int) -> Dict:
        """Calculate EMI for loans"""
        monthly_rate = annual_rate / (12 * 100)
        
        if monthly_rate > 0:
            emi = principal * monthly_rate * ((1 + monthly_rate) ** tenure_months) / (((1 + monthly_rate) ** tenure_months) - 1)
        else:
            emi = principal / tenure_months
        
        total_payment = emi * tenure_months
        total_interest = total_payment - principal
        
        return {
            "loan_amount": f"₹{principal:,.0f}",
            "interest_rate": f"{annual_rate}%",
            "tenure": f"{tenure_months} months",
            "emi": f"₹{emi:,.0f}",
            "total_payment": f"₹{total_payment:,.0f}",
            "total_interest": f"₹{total_interest:,.0f}",
            "principal": f"₹{principal:,.0f}"
        }
    
    def calculate_retirement_corpus(self, current_age: int, retirement_age: int, 
                                   monthly_expense: float, inflation: float = 6) -> Dict:
        """Calculate retirement corpus needed"""
        years_to_retirement = retirement_age - current_age
        years_in_retirement = 85 - retirement_age  # Assume life till 85
        
        # Future monthly expense at retirement
        future_expense = monthly_expense * ((1 + inflation/100) ** years_to_retirement)
        
        # Annual expense at retirement
        annual_expense = future_expense * 12
        
        # Corpus needed (simplified - assuming 4% withdrawal rate)
        corpus_needed = annual_expense * 25
        
        # Monthly SIP required at different returns
        sip_12 = self.calculate_sip_required(corpus_needed, years_to_retirement, 12)
        
        return {
            "current_age": current_age,
            "retirement_age": retirement_age,
            "current_monthly_expense": f"₹{monthly_expense:,.0f}",
            "inflation_assumed": f"{inflation}%",
            "future_monthly_expense": f"₹{future_expense:,.0f}",
            "corpus_required": f"₹{corpus_needed:,.0f}",
            "years_to_retirement": years_to_retirement,
            "monthly_sip_required": sip_12["monthly_sip_required"]
        }
    
    def calculate_emergency_fund(self, monthly_expense: float, dependents: int = 0, 
                                job_type: str = "salaried") -> Dict:
        """Calculate emergency fund requirement"""
        # Base months of expenses needed
        if job_type == "salaried":
            months_needed = 6
        elif job_type == "business":
            months_needed = 12
        else:  # freelancer
            months_needed = 9
        
        # Add for dependents
        months_needed += dependents * 1.5
        
        emergency_fund = monthly_expense * months_needed
        
        # Savings plan
        savings_6_months = emergency_fund / 6
        savings_12_months = emergency_fund / 12
        
        return {
            "monthly_expense": f"₹{monthly_expense:,.0f}",
            "months_recommended": months_needed,
            "emergency_fund_needed": f"₹{emergency_fund:,.0f}",
            "job_type": job_type,
            "dependents": dependents,
            "savings_plan": {
                "aggressive_6_months": f"₹{savings_6_months:,.0f}/month",
                "moderate_12_months": f"₹{savings_12_months:,.0f}/month"
            },
            "where_to_keep": "High-yield savings account or liquid funds for easy access"
        }
    
    def calculate_insurance_need(self, annual_income: float, age: int, 
                                dependents: int, existing_loans: float = 0) -> Dict:
        """Calculate life insurance requirement"""
        # Human Life Value method
        years_to_retirement = 60 - age
        
        # Base coverage
        base_coverage = annual_income * 10
        
        # Add for dependents
        dependent_coverage = dependents * 2500000  # 25 lakhs per dependent
        
        # Add existing loans
        total_coverage = base_coverage + dependent_coverage + existing_loans
        
        # Premium estimation (rough)
        premium_per_crore = 8000 if age < 30 else 12000 if age < 40 else 20000
        estimated_premium = (total_coverage / 10000000) * premium_per_crore
        
        return {
            "annual_income": f"₹{annual_income:,.0f}",
            "age": age,
            "dependents": dependents,
            "existing_loans": f"₹{existing_loans:,.0f}",
            "recommended_coverage": f"₹{total_coverage:,.0f}",
            "estimated_annual_premium": f"₹{estimated_premium:,.0f}",
            "coverage_breakup": {
                "income_replacement": f"₹{base_coverage:,.0f}",
                "dependent_needs": f"₹{dependent_coverage:,.0f}",
                "loan_coverage": f"₹{existing_loans:,.0f}"
            },
            "recommendation": "Buy term insurance only. Avoid ULIP/endowment plans."
        }
    
    def get_personalized_advice(self, user_profile: Dict, query: str) -> str:
        """Generate personalized advice based on user profile"""
        age = user_profile.get('age', 25)
        income = user_profile.get('monthly_income', 30000)
        risk_tolerance = user_profile.get('risk_tolerance', 'moderate')
        
        # Personalized recommendations based on profile
        advice = []
        
        if age < 30:
            advice.append("Start early! Even ₹1,000/month SIP from age 25 can create ₹1 crore by 60.")
            advice.append("Focus on equity (70-80% portfolio) for long-term wealth creation.")
        elif age < 40:
            advice.append("Peak earning years - maximize investments now.")
            advice.append("Balance portfolio: 60% equity, 30% debt, 10% gold.")
        else:
            advice.append("Focus on wealth preservation along with growth.")
            advice.append("Increase debt allocation to 40-50% for stability.")
        
        if income < 25000:
            advice.append("Start with ₹500 SIP in index funds - discipline matters more than amount.")
            advice.append("Build ₹50,000 emergency fund first before aggressive investing.")
        elif income < 50000:
            advice.append("Target 20% savings rate (₹10,000/month).")
            advice.append("Use 80C fully - ELSS funds give tax saving + good returns.")
        else:
            advice.append("Optimize taxes - use 80C, 80D, consider NPS for extra ₹50,000 deduction.")
            advice.append("Diversify beyond mutual funds - direct stocks, international funds.")
        
        if risk_tolerance == "low":
            advice.append("Consider 70% debt, 30% equity allocation for peace of mind.")
            advice.append("PPF + Debt funds + Large-cap funds suit your risk profile.")
        elif risk_tolerance == "high":
            advice.append("You can handle volatility - consider 80% equity allocation.")
            advice.append("Add mid-cap and small-cap funds for higher returns.")
        
        return " ".join(advice)
    
    def get_statistics_response(self) -> str:
        """Get formatted statistics about Indian financial literacy"""
        stats_text = f"""
        📊 **Indian Financial Literacy Statistics:**
        
        • Only {self.statistics['financial_literacy_rate']} of Indian adults are financially literate
        • {self.statistics['youth_investment_rate']}
        • {self.statistics['mutual_fund_investors']} in mutual funds
        • {self.statistics['sip_accounts']} showing growing investment culture
        • Average Indian saves {self.statistics['average_savings_rate']}
        • {self.statistics['digital_payment_users']} showing digital adoption
        
        **The Problem:** Young Indians (18-25) face:
        - Complex financial jargon
        - No personalized guidance
        - Generic advice not suited to Indian context
        - Lack of step-by-step actionable plans
        """
        return stats_text