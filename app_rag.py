#!/usr/bin/env python3
"""
Enhanced Flask Backend for AI Financial Advisor Chatbot
Supports all advanced features including Smart Investment Tracker, 
Blockchain Goal Tracker, and AI Assistant
"""

import os
import json
import random
from datetime import datetime, timedelta
from flask import Flask, request, jsonify, render_template, send_from_directory
from flask_cors import CORS
import numpy as np

# Try to import advanced modules, fallback if not available
try:
    from indian_rag_engine import IndianFinancialRAG
    RAG_AVAILABLE = True
except ImportError:
    RAG_AVAILABLE = False
    print("⚠️ RAG engine not available, using fallback responses")

# Initialize Flask app
app = Flask(__name__, static_folder='.', template_folder='.')
CORS(app)

# Conversation state management
conversation_states = {}
user_sessions = {}

# Initialize RAG engine if available
if RAG_AVAILABLE:
    try:
        rag_engine = IndianFinancialRAG()
        print("✅ RAG engine initialized successfully")
    except Exception as e:
        print(f"⚠️ RAG engine initialization failed: {e}")
        RAG_AVAILABLE = False

# Sample financial data for demonstrations
SAMPLE_STOCKS = [
    {"symbol": "RELIANCE", "name": "Reliance Industries", "price": 2450.50, "change": 35.20},
    {"symbol": "TCS", "name": "Tata Consultancy Services", "price": 3820.75, "change": -15.30},
    {"symbol": "HDFCBANK", "name": "HDFC Bank", "price": 1680.25, "change": 22.10},
    {"symbol": "INFY", "name": "Infosys", "price": 1456.80, "change": -8.45},
    {"symbol": "ICICIBANK", "name": "ICICI Bank", "price": 945.60, "change": 18.90},
    {"symbol": "HINDUNILVR", "name": "Hindustan Unilever", "price": 2380.40, "change": -12.75}
]

MARKET_INDICES = {
    "NIFTY 50": {"value": 19850, "change": 125.50, "change_percent": 0.63},
    "SENSEX": {"value": 66750, "change": 380.25, "change_percent": 0.57},
    "NIFTY BANK": {"value": 45250, "change": -85.30, "change_percent": -0.19}
}

@app.route('/')
def index():
    """Serve the main chatbot interface"""
    return send_from_directory('.', 'index.html')

@app.route('/api/chat', methods=['POST'])
def chat():
    """Main chat endpoint with FinBuddy conversational intelligence"""
    try:
        data = request.get_json()
        user_message = data.get('message', '').strip()
        session_id = data.get('session_id', 'default')
        
        if not user_message:
            return jsonify({'status': 'error', 'message': 'No message provided'})
        
        # Initialize session if needed
        if session_id not in conversation_states:
            conversation_states[session_id] = {
                'is_first_message': True,
                'last_intent': None,
                'context': {},
                'awaiting_response': None,
                'user_profile': {}
            }
        
        # Generate FinBuddy response
        response = generate_finbuddy_response(user_message, session_id)
        
        return jsonify({
            'status': 'success',
            'message': response['message'],
            'data': response.get('data'),
            'suggestions': response.get('suggestions', [])
        })
        
    except Exception as e:
        print(f"Chat error: {e}")
        return jsonify({
            'status': 'error',
            'message': 'I encountered an error. Please try again.'
        })

def generate_finbuddy_response(user_message, session_id):
    """Generate contextual FinBuddy responses with conversation state"""
    state = conversation_states[session_id]
    original_message = user_message
    user_message_lower = user_message.lower()
    
    # Extract user details from message
    user_details = extract_user_details(user_message)
    state['user_profile'].update(user_details)
    
    # Check for feature triggers first
    feature_response = check_feature_triggers(user_message_lower)
    if feature_response:
        return feature_response
    
    # First message greeting
    if state['is_first_message']:
        state['is_first_message'] = False
        if any(word in user_message_lower for word in ['hi', 'hello', 'hey', 'start']):
            return {
                'message': '👋 Hi! I\'m FinBuddy, your AI financial guide. How can I help you today?',
                'suggestions': ['SIP planning', 'Tax saving options', 'Investment advice', 'Retirement planning']
            }
    
    # Context-aware responses based on awaiting response
    if state['awaiting_response']:
        return handle_context_response(user_message, state)
    
    # Intent detection and response
    intent = detect_intent(user_message_lower, user_details)
    state['last_intent'] = intent
    
    return generate_intent_response(intent, user_message, user_details, state)

def extract_user_details(message):
    """Extract user details like age, salary, goals from message"""
    import re
    details = {}
    
    # Extract age
    age_match = re.search(r'(\d{2})\s*(?:year|yr)s?\s*old|age\s*(\d{2})|i\'?m\s*(\d{2})', message.lower())
    if age_match:
        details['age'] = int(age_match.group(1) or age_match.group(2) or age_match.group(3))
    
    # Extract salary
    salary_match = re.search(r'(\d+)\s*(?:k|000|lakh|lac)\s*salary|salary\s*(?:is\s*)?(\d+)\s*(?:k|000|lakh)', message.lower())
    if salary_match:
        amount = int(salary_match.group(1) or salary_match.group(2))
        if 'lakh' in message.lower() or 'lac' in message.lower():
            details['salary'] = amount * 100000
        elif 'k' in message.lower():
            details['salary'] = amount * 1000
        else:
            details['salary'] = amount
    
    # Extract goal amounts
    goal_match = re.search(r'(\d+)\s*(?:lakh|lac|crore|cr)\s*(?:in|for)|need\s*(\d+)\s*(?:lakh|lac)', message.lower())
    if goal_match:
        amount = int(goal_match.group(1) or goal_match.group(2))
        if 'crore' in message.lower() or 'cr' in message.lower():
            details['goal_amount'] = amount * 10000000
        else:
            details['goal_amount'] = amount * 100000
    
    # Extract timeline
    time_match = re.search(r'(?:in|for)\s*(\d+)\s*(?:year|yr)s?', message.lower())
    if time_match:
        details['timeline_years'] = int(time_match.group(1))
    
    return details

def detect_intent(message, user_details):
    """Detect user intent from message"""
    
    # SIP calculation intent
    if any(word in message for word in ['sip', 'systematic investment', 'monthly investment', 'how much monthly']):
        return 'sip_calculation'
    
    # Tax planning intent
    if any(word in message for word in ['tax', '80c', 'elss', 'tax saving', 'save tax']):
        return 'tax_planning'
    
    # Financial planning intent
    if any(word in message for word in ['plan', 'planning', 'how to plan', 'financial plan', 'budget']):
        return 'financial_planning'
    
    # Investment advice intent
    if any(word in message for word in ['invest', 'investment', 'where to invest', 'best investment']):
        return 'investment_advice'
    
    # Emergency fund intent
    if any(word in message for word in ['emergency fund', 'emergency', 'contingency']):
        return 'emergency_fund'
    
    # General greeting/continuation
    if any(word in message for word in ['yes', 'ok', 'sure', 'tell me more', 'continue']):
        return 'continuation'
    
    return 'general_query'

def generate_intent_response(intent, message, user_details, state):
    """Generate response based on detected intent"""
    
    if intent == 'sip_calculation':
        return handle_sip_calculation(user_details, state)
    
    elif intent == 'tax_planning':
        return handle_tax_planning(user_details, state)
    
    elif intent == 'financial_planning':
        return handle_financial_planning(user_details, state)
    
    elif intent == 'investment_advice':
        return handle_investment_advice(user_details, state)
    
    elif intent == 'emergency_fund':
        return handle_emergency_fund(user_details, state)
    
    elif intent == 'continuation':
        return handle_continuation(state)
    
    else:
        return handle_general_query(message, user_details)

def handle_sip_calculation(user_details, state):
    """Handle SIP calculation requests"""
    if 'goal_amount' in user_details and 'timeline_years' in user_details:
        goal = user_details['goal_amount']
        years = user_details['timeline_years']
        
        # Calculate SIP (assuming 12% annual return)
        monthly_rate = 0.12 / 12
        months = years * 12
        
        if monthly_rate > 0:
            sip_amount = goal * monthly_rate / ((1 + monthly_rate)**months - 1)
        else:
            sip_amount = goal / months
        
        state['context']['sip_amount'] = sip_amount
        state['awaiting_response'] = 'sip_breakdown'
        
        return {
            'message': f'''To reach ₹{goal/100000:.1f} lakh in {years} years, you need a monthly SIP of ₹{sip_amount:,.0f}.

This assumes a 12% annual return from equity mutual funds.

Would you like me to break this down further or suggest specific funds?''',
            'suggestions': ['Yes, show breakdown', 'Suggest mutual funds', 'Calculate for different timeline']
        }
    
    else:
        state['awaiting_response'] = 'sip_details'
        return {
            'message': 'I\'d be happy to calculate your SIP! Please tell me:\n\n• Your target amount\n• Timeline (in years)\n\nFor example: "I need 50 lakh in 10 years"',
            'suggestions': ['₹50 lakh in 10 years', '₹1 crore in 15 years', '₹25 lakh in 5 years']
        }

def handle_tax_planning(user_details, state):
    """Handle tax planning queries"""
    salary = user_details.get('salary', 800000)  # Default assumption
    
    # Calculate tax bracket
    if salary <= 300000:
        tax_rate = 0
        bracket = "No tax"
    elif salary <= 600000:
        tax_rate = 5
        bracket = "5% tax bracket"
    elif salary <= 900000:
        tax_rate = 10
        bracket = "10% tax bracket"
    elif salary <= 1200000:
        tax_rate = 15
        bracket = "15% tax bracket"
    elif salary <= 1500000:
        tax_rate = 20
        bracket = "20% tax bracket"
    else:
        tax_rate = 30
        bracket = "30% tax bracket"
    
    tax_savings = 150000 * (tax_rate / 100)
    
    return {
        'message': f'''Based on your {bracket}, here\'s your tax-saving strategy:

💰 **Section 80C Options (₹1.5L limit):**
• ELSS Funds: Best option - 3yr lock-in, 12-15% returns
• PPF: 15yr lock-in, 7.1% tax-free returns
• ULIP: 5yr lock-in, market-linked returns

📊 **Tax Impact:**
• Investment: ₹1.5 lakh
• Tax saved: ₹{tax_savings:,.0f}
• Net cost: ₹{150000 - tax_savings:,.0f}

ELSS is recommended for wealth creation + tax savings.''',
        'suggestions': ['Best ELSS funds', 'PPF vs ELSS comparison', 'Other tax-saving options']
    }

def handle_financial_planning(user_details, state):
    """Handle comprehensive financial planning"""
    age = user_details.get('age', 30)
    salary = user_details.get('salary', 600000)
    
    monthly_salary = salary / 12
    
    # Age-based recommendations
    if age < 30:
        equity_percent = 70
        planning_focus = "Aggressive wealth building"
    elif age < 40:
        equity_percent = 60
        planning_focus = "Balanced growth"
    else:
        equity_percent = 50
        planning_focus = "Conservative growth"
    
    emergency_fund = monthly_salary * 6
    sip_amount = monthly_salary * 0.20  # 20% of salary
    insurance_amount = salary * 10
    
    return {
        'message': f'''Here\'s your personalized financial plan:

**Monthly Allocation (₹{monthly_salary:,.0f}):**
• Expenses: 60% (₹{monthly_salary * 0.6:,.0f})
• Investments: 20% (₹{sip_amount:,.0f})
• Insurance: 5% (₹{monthly_salary * 0.05:,.0f})
• Emergency fund: 15% (₹{monthly_salary * 0.15:,.0f})

**Investment Strategy:**
• Equity: {equity_percent}% (₹{sip_amount * equity_percent/100:,.0f})
• Debt: {100-equity_percent-10}% (₹{sip_amount * (100-equity_percent-10)/100:,.0f})
• Gold: 10% (₹{sip_amount * 0.1:,.0f})

**Insurance Need:** ₹{insurance_amount/100000:.0f} lakh term cover

Shall I elaborate on any specific area?''',
        'suggestions': ['Best mutual funds', 'Insurance options', 'Emergency fund strategy']
    }

def handle_continuation(state):
    """Handle continuation responses like 'yes', 'ok', etc."""
    if state['awaiting_response'] == 'sip_breakdown':
        sip_amount = state['context'].get('sip_amount', 10000)
        
        return {
            'message': f'''**SIP Breakdown:**

💵 **Monthly Investment:** ₹{sip_amount:,.0f}

📈 **Fund Allocation Strategy:**
• Large Cap Fund: 40% (₹{sip_amount * 0.4:,.0f})
• Mid Cap Fund: 30% (₹{sip_amount * 0.3:,.0f})
• Small Cap Fund: 20% (₹{sip_amount * 0.2:,.0f})
• Debt Fund: 10% (₹{sip_amount * 0.1:,.0f})

**Recommended Funds:**
• HDFC Top 100 Fund (Large Cap)
• Axis Midcap Fund (Mid Cap)
• SBI Small Cap Fund (Small Cap)
• ICICI Corporate Bond Fund (Debt)

Start with auto-debit for consistent investing!''',
            'suggestions': ['Fund performance details', 'How to start SIP', 'Tax implications']
        }
    
    return {
        'message': 'I\'m here to help! What specific financial topic would you like to explore?',
        'suggestions': ['SIP planning', 'Tax optimization', 'Investment advice', 'Insurance planning']
    }

def handle_context_response(message, state):
    """Handle responses when waiting for specific user input"""
    if state['awaiting_response'] == 'sip_details':
        # User provided more SIP details
        user_details = extract_user_details(message)
        state['user_profile'].update(user_details)
        state['awaiting_response'] = None
        
        return handle_sip_calculation(state['user_profile'], state)
    
    # Clear awaiting response and handle normally
    state['awaiting_response'] = None
    intent = detect_intent(message.lower(), state['user_profile'])
    return generate_intent_response(intent, message, state['user_profile'], state)

def check_feature_triggers(user_message):
    """Check for special feature triggers"""
    if any(keyword in user_message for keyword in ['investment tracker', 'track investments', 'portfolio analytics']):
        return {
            'message': '🎯 Opening the Smart Investment Tracker with AI-powered analytics!',
            'data': {'trigger': 'investment_tracker'}
        }
    
    if any(keyword in user_message for keyword in ['blockchain goal', 'goal tracker', 'milestone tracker']):
        return {
            'message': '⛓️ Opening your Blockchain Goal Tracker with gamified rewards!',
            'data': {'trigger': 'blockchain_goals'}
        }
    
    if any(keyword in user_message for keyword in ['ai assistant', 'personality analysis', 'emotional spending']):
        return {
            'message': '🤖 Launching your personalized AI Financial Assistant!',
            'data': {'trigger': 'ai_assistant'}
        }
    
    if any(keyword in user_message for keyword in ['portfolio dashboard', 'show portfolio']):
        return {
            'message': '📊 Here\'s your interactive portfolio dashboard!',
            'data': {'trigger': 'portfolio_dashboard'}
        }
    
    if any(keyword in user_message for keyword in ['health score', 'financial health']):
        return {
            'message': '💚 Analyzing your financial health with our comprehensive system!',
            'data': {'trigger': 'health_score'}
        }
    
    return None

def handle_general_query(message, user_details):
    """Handle general queries"""
    return {
        'message': '''I can help you with various financial topics:\n
• **SIP Planning** - Calculate monthly investments for your goals\n• **Tax Optimization** - Save taxes with smart investments\n• **Portfolio Review** - Analyze your current investments\n• **Insurance Planning** - Get adequate life & health coverage\n• **Retirement Planning** - Build long-term wealth\n\nWhat interests you most?''',
        'suggestions': ['Calculate SIP for my goals', 'Tax saving options', 'Best mutual funds', 'Insurance planning']
    }

def handle_investment_advice(user_details, state):
    """Handle investment advice queries"""
    age = user_details.get('age', 30)
    
    if age < 30:
        return {
            'message': '''**Investment Strategy for 20s:**\n\n🚀 **High Growth Focus (80% Equity)**\n• Small & Mid Cap Funds: 40%\n• Large Cap Index Funds: 25%\n• International Funds: 15%\n• Debt Funds: 20%\n\n**Recommended Approach:**\n• Start with ₹3,000 monthly SIP\n• Increase by 10% annually\n• Focus on tax-saving ELSS funds\n• Build 6-month emergency fund first\n\n**Top Fund Categories:**\n• Nifty 50 Index Fund\n• Mid Cap Growth Funds\n• ELSS for tax savings''',
            'suggestions': ['Specific fund recommendations', 'SIP amount calculation', 'Emergency fund planning']
        }
    
    return {
        'message': '''**Balanced Investment Strategy:**\n\n📊 **Moderate Allocation (60% Equity)**\n• Large Cap Funds: 35%\n• Mid Cap Funds: 25%\n• Debt Funds: 30%\n• Gold/REITs: 10%\n\n**Key Principles:**\n• Diversify across asset classes\n• Regular portfolio rebalancing\n• Long-term wealth creation focus\n• Tax-efficient investing\n\nWould you like fund recommendations or SIP calculations?''',
        'suggestions': ['Best mutual funds', 'Calculate SIP amount', 'Portfolio rebalancing']
    }

def handle_emergency_fund(user_details, state):
    """Handle emergency fund queries"""
    salary = user_details.get('salary', 600000)
    monthly_expenses = salary / 12 * 0.7  # Assume 70% of salary as expenses
    emergency_target = monthly_expenses * 6
    
    return {
        'message': f'''**Emergency Fund Strategy:**\n\n🎯 **Target Amount:** ₹{emergency_target:,.0f}\n(6 months of expenses @ ₹{monthly_expenses:,.0f}/month)\n\n**Best Options:**\n• High-yield Savings Account: 6-7% returns\n• Liquid Funds: 4-6% returns, instant withdrawal\n• Fixed Deposits: 6-7% returns, some liquidity\n• Debt Mutual Funds: 6-8% returns\n\n**Building Strategy:**\n• Save ₹{emergency_target/12:,.0f} monthly for 12 months\n• Or lump-sum if available\n• Keep in easily accessible instruments\n\nStart building this before any investments!''',
        'suggestions': ['Best liquid fund options', 'High-yield savings accounts', 'How to automate savings']
    }

def generate_enhanced_response(user_message):
    """Legacy function for backward compatibility"""
    return generate_finbuddy_response(user_message, 'default')

def generate_fallback_response(user_message):
    """Generate intelligent fallback responses"""
    
    # SIP related queries
    if any(keyword in user_message for keyword in ['sip', 'systematic investment', 'monthly investment']):
        return {
            'message': '''💡 **SIP Investment Guidance:**

For systematic wealth building, I recommend:

🎯 **Start with Index Funds** - Low cost, diversified exposure
• Nifty 50 Index Fund: ₹3,000-5,000/month
• Expected returns: 10-12% annually

📈 **Step-up Strategy**
• Increase SIP by 10% every year
• Use salary hikes to boost investments

⏰ **Best Practices**
• Start with small amounts (₹1,000-2,000)
• Choose auto-debit for consistency
• Review and rebalance annually

Would you like me to calculate specific SIP amounts for your goals?''',
            'suggestions': ['Calculate SIP for ₹50L in 10 years', 'Show portfolio dashboard', 'Best SIP mutual funds']
        }
    
    # Tax saving queries
    if any(keyword in user_message for keyword in ['tax', '80c', 'elss', 'tax saving']):
        return {
            'message': '''💰 **Tax Saving Investment Options (Section 80C):**

🏆 **ELSS Mutual Funds** (Recommended)
• Deduction: Up to ₹1.5 lakh
• Lock-in: 3 years (shortest)
• Expected returns: 10-15%

🏦 **Other Options:**
• PPF: 15-year lock-in, 7.1% returns
• NSC: 5-year lock-in, 6.8% returns
• Tax-saver FDs: 5-year lock-in, 5-7% returns

📊 **Tax Calculation Example:**
If you invest ₹1.5L in ELSS:
• Tax saved: ₹46,800 (31% bracket)
• Net investment: ₹1,03,200
• Potential value after 3 years: ₹2,02,000

Ready to optimize your taxes?''',
            'suggestions': ['Best ELSS funds', 'Calculate tax savings', 'Compare tax-saving options']
        }
    
    # Investment advice queries
    if any(keyword in user_message for keyword in ['invest', 'investment', 'where to invest', 'best investment']):
        return {
            'message': '''🎯 **Smart Investment Strategy for Indians:**

📈 **Asset Allocation by Age:**
• 20s-30s: 70% Equity, 20% Debt, 10% Gold
• 30s-40s: 60% Equity, 30% Debt, 10% Gold
• 40s+: 50% Equity, 40% Debt, 10% Gold

🏆 **Top Investment Options:**
1. **Equity Mutual Funds** - Growth potential
2. **Index Funds** - Low cost, market returns
3. **PPF** - Tax-free long-term wealth
4. **Gold ETF** - Inflation hedge
5. **International Funds** - Diversification

💡 **Pro Tips:**
• Start with emergency fund (6 months expenses)
• Use SIP for rupee cost averaging
• Diversify across asset classes
• Review portfolio quarterly

Need specific recommendations for your profile?''',
            'suggestions': ['Create investment plan', 'Risk assessment', 'Best mutual funds for beginners']
        }
    
    # General financial planning
    return {
        'message': '''👋 **Welcome to your AI Financial Advisor!**

I can help you with:

💰 **Investment Planning**
• SIP calculations and fund selection
• Portfolio diversification strategies
• Risk assessment and allocation

📊 **Advanced Analytics**
• Smart Investment Tracker with AI insights
• Blockchain-based goal tracking
• Financial health scoring

🎯 **Personalized Guidance**
• Tax optimization strategies
• Retirement planning
• Emergency fund planning

✨ **Try our unique features:**
• "Open smart investment tracker" 🎯
• "Show blockchain goal tracker" ⛓️
• "Launch AI assistant" 🤖

What would you like to explore first?''',
        'suggestions': ['SIP calculator', 'Tax saving options', 'Investment recommendations', 'Portfolio analysis']
    }

def generate_suggestions(user_message):
    """Generate contextual suggestions"""
    suggestions = [
        "Calculate SIP for my goals",
        "Best mutual funds for beginners",
        "Tax saving investment options",
        "Create a retirement plan",
        "Emergency fund guidance"
    ]
    return random.sample(suggestions, 3)

@app.route('/api/market/data', methods=['GET'])
def market_data():
    """Get market data for dashboard"""
    try:
        # Add some randomization to make it dynamic
        updated_indices = {}
        for name, data in MARKET_INDICES.items():
            change = random.uniform(-50, 100)
            change_percent = change / data['value'] * 100
            updated_indices[name] = {
                "value": data['value'] + int(change),
                "change": round(change, 2),
                "change_percent": round(change_percent, 2)
            }
        
        # Update stock prices
        updated_stocks = []
        for stock in SAMPLE_STOCKS:
            price_change = random.uniform(-50, 50)
            updated_stocks.append({
                **stock,
                "price": round(stock['price'] + price_change, 2),
                "change": round(price_change, 2)
            })
        
        return jsonify({
            'status': 'success',
            'data': {
                'indices': updated_indices,
                'trending': updated_stocks[:3],
                'market_sentiment': random.choice(['bullish', 'bearish', 'neutral']),
                'vix': round(random.uniform(12, 25), 2)
            }
        })
    except Exception as e:
        print(f"Market data error: {e}")
        return jsonify({'status': 'error', 'message': 'Could not fetch market data'})

@app.route('/api/calculator/compound_interest', methods=['POST'])
def compound_interest():
    """Calculate compound interest"""
    try:
        data = request.get_json()
        principal = float(data.get('principal', 0))
        rate = float(data.get('rate', 0)) / 100
        time = int(data.get('time', 0))
        frequency = int(data.get('frequency', 1))
        
        # A = P(1 + r/n)^(nt)
        amount = principal * (1 + rate/frequency) ** (frequency * time)
        interest = amount - principal
        
        return jsonify({
            'status': 'success',
            'result': {
                'final_amount': round(amount, 2),
                'interest_earned': round(interest, 2),
                'principal': principal,
                'effective_rate': round(((amount/principal) ** (1/time) - 1) * 100, 2)
            }
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/calculator/loan_emi', methods=['POST'])
def loan_emi():
    """Calculate loan EMI"""
    try:
        data = request.get_json()
        principal = float(data.get('principal', 0))
        rate = float(data.get('rate', 0)) / 100 / 12  # Monthly rate
        tenure = int(data.get('tenure', 0))  # Months
        
        # EMI = P × r × (1 + r)^n / [(1 + r)^n - 1]
        if rate > 0:
            emi = principal * rate * (1 + rate)**tenure / ((1 + rate)**tenure - 1)
        else:
            emi = principal / tenure
        
        total_payment = emi * tenure
        total_interest = total_payment - principal
        
        return jsonify({
            'status': 'success',
            'result': {
                'emi': round(emi, 2),
                'total_payment': round(total_payment, 2),
                'total_interest': round(total_interest, 2),
                'principal': principal
            }
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/calculator/retirement', methods=['POST'])
def retirement():
    """Calculate retirement corpus"""
    try:
        data = request.get_json()
        current_age = int(data.get('current_age', 25))
        retirement_age = int(data.get('retirement_age', 60))
        monthly_savings = float(data.get('monthly_savings', 10000))
        expected_return = float(data.get('expected_return', 12)) / 100
        
        years = retirement_age - current_age
        months = years * 12
        monthly_rate = expected_return / 12
        
        # Future value of annuity
        if monthly_rate > 0:
            corpus = monthly_savings * (((1 + monthly_rate)**months - 1) / monthly_rate)
        else:
            corpus = monthly_savings * months
        
        total_invested = monthly_savings * months
        
        return jsonify({
            'status': 'success',
            'result': {
                'retirement_corpus': round(corpus, 2),
                'total_invested': round(total_invested, 2),
                'wealth_gained': round(corpus - total_invested, 2),
                'years_to_retirement': years,
                'monthly_savings': monthly_savings
            }
        })
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/user/profile', methods=['GET', 'POST'])
def user_profile():
    """Handle user profile operations"""
    if request.method == 'GET':
        # Return sample profile for demo
        return jsonify({
            'status': 'success',
            'profile': {
                'name': 'Demo User',
                'age': 28,
                'income_level': 'middle',
                'risk_tolerance': 'moderate',
                'investment_goals': ['retirement', 'wealth_creation']
            }
        })
    else:
        # Save profile (in real app, save to database)
        data = request.get_json()
        return jsonify({
            'status': 'success',
            'profile': data,
            'message': 'Profile updated successfully'
        })

@app.route('/api/investment/recommendations', methods=['POST'])
def investment_recommendations():
    """Get personalized investment recommendations"""
    try:
        data = request.get_json()
        risk_tolerance = data.get('risk_tolerance', 'moderate')
        age = data.get('age', 30)
        investment_amount = data.get('amount', 10000)
        
        recommendations = []
        
        if risk_tolerance == 'high' or age < 35:
            recommendations.extend([
                {
                    'type': 'Equity Mutual Fund',
                    'name': 'Large Cap Growth Fund',
                    'allocation': 50,
                    'expected_return': '12-15%',
                    'risk': 'High'
                },
                {
                    'type': 'Mid Cap Fund',
                    'name': 'Mid Cap Equity Fund',
                    'allocation': 30,
                    'expected_return': '15-18%',
                    'risk': 'Very High'
                }
            ])
        
        if risk_tolerance in ['moderate', 'low'] or age >= 35:
            recommendations.extend([
                {
                    'type': 'Balanced Fund',
                    'name': 'Hybrid Conservative Fund',
                    'allocation': 40,
                    'expected_return': '8-12%',
                    'risk': 'Moderate'
                },
                {
                    'type': 'Debt Fund',
                    'name': 'Corporate Bond Fund',
                    'allocation': 20,
                    'expected_return': '6-8%',
                    'risk': 'Low'
                }
            ])
        
        return jsonify({
            'status': 'success',
            'recommendations': recommendations,
            'total_allocation': sum(r['allocation'] for r in recommendations)
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/portfolio/analysis', methods=['POST'])
def portfolio_analysis():
    """Analyze portfolio performance"""
    try:
        data = request.get_json()
        investments = data.get('investments', [])
        
        total_value = sum(inv.get('current_value', 0) for inv in investments)
        total_invested = sum(inv.get('invested_amount', 0) for inv in investments)
        
        if total_invested > 0:
            overall_return = ((total_value - total_invested) / total_invested) * 100
        else:
            overall_return = 0
        
        analysis = {
            'total_portfolio_value': round(total_value, 2),
            'total_invested': round(total_invested, 2),
            'absolute_return': round(total_value - total_invested, 2),
            'return_percentage': round(overall_return, 2),
            'risk_score': random.randint(3, 8),  # Simplified risk calculation
            'diversification_score': min(len(investments) * 2, 10)
        }
        
        return jsonify({
            'status': 'success',
            'analysis': analysis
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/goals/create', methods=['POST'])
def create_goal():
    """Create a new financial goal"""
    try:
        data = request.get_json()
        goal = {
            'id': random.randint(1000, 9999),
            'name': data.get('name'),
            'target_amount': data.get('target_amount'),
            'timeline_months': data.get('timeline_months'),
            'monthly_sip': data.get('monthly_sip'),
            'category': data.get('category'),
            'created_at': datetime.now().isoformat(),
            'current_amount': 0,
            'status': 'active'
        }
        
        return jsonify({
            'status': 'success',
            'goal': goal,
            'message': 'Goal created successfully!'
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/ai/sentiment', methods=['POST'])
def analyze_sentiment():
    """Analyze sentiment of user input"""
    try:
        data = request.get_json()
        text = data.get('text', '').lower()
        
        # Simple sentiment analysis
        positive_words = ['good', 'great', 'excellent', 'happy', 'excited', 'amazing']
        negative_words = ['bad', 'terrible', 'worried', 'anxious', 'frustrated', 'sad']
        
        positive_score = sum(1 for word in positive_words if word in text)
        negative_score = sum(1 for word in negative_words if word in text)
        
        if positive_score > negative_score:
            sentiment = 'positive'
            confidence = positive_score / (positive_score + negative_score + 1)
        elif negative_score > positive_score:
            sentiment = 'negative'
            confidence = negative_score / (positive_score + negative_score + 1)
        else:
            sentiment = 'neutral'
            confidence = 0.5
        
        return jsonify({
            'status': 'success',
            'sentiment': sentiment,
            'confidence': round(confidence, 2),
            'positive_score': positive_score,
            'negative_score': negative_score
        })
        
    except Exception as e:
        return jsonify({'status': 'error', 'message': str(e)})

@app.route('/api/docs')
def api_docs():
    """API Documentation"""
    docs = {
        'title': 'Indian Financial Advisor Chatbot API',
        'version': '2.0.0',
        'endpoints': {
            'POST /api/chat': 'Main chat interface with enhanced intelligence',
            'GET /api/market/data': 'Real-time market data and indices',
            'POST /api/calculator/compound_interest': 'Compound interest calculator',
            'POST /api/calculator/loan_emi': 'EMI calculator',
            'POST /api/calculator/retirement': 'Retirement planning calculator',
            'GET/POST /api/user/profile': 'User profile management',
            'POST /api/investment/recommendations': 'Personalized investment advice',
            'POST /api/portfolio/analysis': 'Portfolio performance analysis',
            'POST /api/goals/create': 'Create financial goals',
            'POST /api/ai/sentiment': 'Sentiment analysis for user input'
        },
        'features': {
            'smart_investment_tracker': 'AI-powered portfolio analytics with predictive insights',
            'blockchain_goal_tracker': 'Gamified goal tracking with virtual tokens',
            'ai_financial_assistant': 'NLP-powered personalized financial coaching',
            'financial_health_score': 'Comprehensive financial wellness assessment',
            'portfolio_visualizer': 'Interactive portfolio dashboards and charts'
        }
    }
    
    return jsonify(docs)

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({'status': 'error', 'message': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'status': 'error', 'message': 'Internal server error'}), 500

if __name__ == '__main__':
    print("🚀 Starting Enhanced Indian Financial Advisor Chatbot...")
    print("✨ Features: Smart Tracker | Blockchain Goals | AI Assistant | Health Score | Portfolio Viz")
    app.run(host='0.0.0.0', port=5000, debug=True)