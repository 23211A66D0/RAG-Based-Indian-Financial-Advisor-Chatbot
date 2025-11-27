"""
Enhanced RAG Engine for Indian Financial Advisor
Specialized for Indian financial context with accurate calculations and domain knowledge
"""

import os
import re
import json
from datetime import datetime
from typing import Dict, List, Optional, Tuple
from indian_finance_kb import IndianFinanceKnowledgeBase
from rag_engine import RAGEngine, FinancialRAGChatbot
import numpy as np

class IndianFinancialRAGEngine(RAGEngine):
    """Enhanced RAG engine with Indian financial context"""
    
    def __init__(self, model_type: str = "openai", api_key: Optional[str] = None):
        # Initialize Indian knowledge base
        self.indian_kb = IndianFinanceKnowledgeBase()
        
        # Initialize parent RAG engine
        super().__init__(model_type=model_type, api_key=api_key)
        
        # Add Indian documents to knowledge base
        self._load_indian_knowledge()
        
        # Rebuild index with Indian content
        self._build_vector_index()
    
    def _load_indian_knowledge(self):
        """Load Indian financial documents into RAG knowledge base"""
        # Add all Indian finance documents
        for doc in self.indian_kb.documents:
            self.knowledge_base.add_document(doc)
    
    def process_calculation_query(self, query: str, user_profile: Dict) -> Dict:
        """Process queries requiring calculations"""
        query_lower = query.lower()
        
        # Extract numbers from query
        numbers = re.findall(r'₹?\d+(?:,\d{3})*(?:\.\d+)?(?:\s*(?:lakh|lakhs|crore|crores|k|thousand)?)?', query)
        
        # Parse amounts
        amounts = []
        for num_str in numbers:
            amount = self._parse_indian_amount(num_str)
            if amount:
                amounts.append(amount)
        
        # SIP calculation queries
        if any(word in query_lower for word in ['sip', 'systematic', 'monthly investment']):
            if 'how much' in query_lower and any(word in query_lower for word in ['need', 'invest', 'required']):
                # Calculate required SIP
                target = amounts[0] if amounts else 1000000  # Default 10 lakhs
                years = self._extract_years(query) or 10
                
                result = self.indian_kb.calculate_sip_required(target, years)
                
                # Generate personalized response
                risk_profile = user_profile.get('risk_tolerance', 'moderate').lower()
                
                response = f"""Based on SIP calculation for ₹{target:,.0f} in {years} years:

**Required Monthly SIP:** {result['monthly_sip_required']} (assuming {result['assumed_return']} returns)

**Based on your {risk_profile} risk profile:**
"""
                
                if risk_profile in ['low', 'conservative']:
                    option = result['risk_adjusted_options']['conservative']
                    response += f"""
• Recommended SIP: {option['monthly_sip']}
• Expected Return: {option['return']} (conservative)
• Suggested Funds: {option['investment_type']}
• This approach prioritizes capital safety over high returns
"""
                elif risk_profile == 'high' or risk_profile == 'aggressive':
                    option = result['risk_adjusted_options']['aggressive']
                    response += f"""
• Recommended SIP: {option['monthly_sip']}
• Expected Return: {option['return']} (aggressive)
• Suggested Funds: {option['investment_type']}
• Higher returns but expect 15-20% volatility
"""
                else:  # moderate
                    option = result['risk_adjusted_options']['moderate']
                    response += f"""
• Recommended SIP: {option['monthly_sip']}
• Expected Return: {option['return']} (moderate)
• Suggested Funds: {option['investment_type']}
• Balanced approach with steady growth
"""
                
                response += f"""

**Step-by-step Action Plan:**
1. Open a demat account (Zerodha/Groww - 15 mins online)
2. Complete KYC with Aadhaar + PAN
3. Choose fund: For beginners, start with Nifty 50 Index Fund
4. Set up auto-debit on 5th of every month
5. Review performance quarterly, don't panic in corrections

💡 **Pro Tip:** Start with even ₹500 if the full amount seems high. Increase by 10% yearly (step-up SIP)."""
                
                return {
                    'response': response,
                    'calculation': result,
                    'confidence': 1.0
                }
        
        # Tax calculation
        elif 'tax' in query_lower and any(word in query_lower for word in ['calculate', 'how much', 'pay']):
            income = amounts[0] if amounts else 600000  # Default 6 lakhs
            regime = 'new' if 'new' in query_lower else 'old' if 'old' in query_lower else 'new'
            
            result = self.indian_kb.calculate_tax(income, regime)
            
            response = f"""**Tax Calculation for FY 2024-25:**

Income: {result['annual_income']}
Tax Regime: {result['regime'].capitalize()}

**Tax Breakdown:**
• Tax: {result['tax_before_cess']}
• Cess (4%): {result['cess']}
• Total Tax: {result['total_tax']}

**Take Home:**
• Annual: {result['take_home_annual']}
• Monthly: {result['take_home_monthly']}
• Effective Tax Rate: {result['effective_tax_rate']}

**Tax Saving Tips:**
1. Use Section 80C fully (₹1.5 lakh) - ELSS gives best returns
2. Health insurance (80D) - ₹25,000-50,000 deduction
3. NPS additional ₹50,000 under 80CCD(1B)
4. Consider new regime if deductions < ₹2.5 lakh

Compare both regimes before choosing!"""
            
            return {
                'response': response,
                'calculation': result,
                'confidence': 1.0
            }
        
        # EMI Calculation
        elif 'emi' in query_lower or 'loan' in query_lower:
            principal = amounts[0] if amounts else 1000000
            rate = self._extract_rate(query) or 8.5
            tenure = self._extract_tenure(query) or 240
            
            result = self.indian_kb.calculate_emi(principal, rate, tenure)
            
            response = f"""**EMI Calculation:**

Loan Amount: {result['loan_amount']}
Interest Rate: {result['interest_rate']}
Tenure: {result['tenure']}

**Your EMI:** {result['emi']}

**Total Cost:**
• Total Payment: {result['total_payment']}
• Total Interest: {result['total_interest']}
• Principal: {result['principal']}

**Money Saving Tips:**
1. Pay 1 extra EMI per year → Save 30% interest
2. Round up EMI (e.g., ₹24,500 → ₹25,000)
3. Use bonus/increments for part-payment
4. Refinance if rates drop by >1%

⚠️ Keep EMI < 40% of monthly income for financial health."""
            
            return {
                'response': response,
                'calculation': result,
                'confidence': 1.0
            }
        
        return None
    
    def _parse_indian_amount(self, amount_str: str) -> float:
        """Parse Indian currency formats"""
        amount_str = amount_str.replace('₹', '').replace(',', '').strip()
        
        # Handle lakhs and crores
        if 'crore' in amount_str.lower():
            num = float(re.findall(r'[\d.]+', amount_str)[0])
            return num * 10000000
        elif 'lakh' in amount_str.lower():
            num = float(re.findall(r'[\d.]+', amount_str)[0])
            return num * 100000
        elif 'k' in amount_str.lower() or 'thousand' in amount_str.lower():
            num = float(re.findall(r'[\d.]+', amount_str)[0])
            return num * 1000
        else:
            try:
                return float(amount_str)
            except:
                return None
    
    def _extract_years(self, query: str) -> Optional[int]:
        """Extract years from query"""
        patterns = [
            r'(\d+)\s*year',
            r'(\d+)\s*yr',
            r'in\s*(\d+)',
        ]
        for pattern in patterns:
            match = re.search(pattern, query, re.IGNORECASE)
            if match:
                return int(match.group(1))
        return None
    
    def _extract_rate(self, query: str) -> Optional[float]:
        """Extract interest rate from query"""
        pattern = r'(\d+(?:\.\d+)?)\s*%'
        match = re.search(pattern, query)
        if match:
            return float(match.group(1))
        return None
    
    def _extract_tenure(self, query: str) -> Optional[int]:
        """Extract loan tenure in months"""
        if 'month' in query.lower():
            pattern = r'(\d+)\s*month'
            match = re.search(pattern, query, re.IGNORECASE)
            if match:
                return int(match.group(1))
        
        # Convert years to months
        years = self._extract_years(query)
        if years:
            return years * 12
        return None
    
    def generate_response(self, query: str, context: List[Dict], 
                         user_profile: Optional[Dict] = None) -> str:
        """Enhanced response generation with Indian context"""
        
        # Check if query needs calculation
        calc_result = self.process_calculation_query(query, user_profile or {})
        if calc_result:
            return calc_result['response']
        
        # Check for statistics request
        if any(word in query.lower() for word in ['statistic', 'literacy', 'problem', 'why important']):
            stats_response = self.indian_kb.get_statistics_response()
            return stats_response
        
        # Get base response from parent
        base_response = super().generate_response(query, context, user_profile)
        
        # Enhance with Indian specific advice
        indian_advice = self.indian_kb.get_personalized_advice(user_profile or {}, query)
        
        # Combine responses
        enhanced_response = f"{base_response}\n\n**Personalized Indian Context:**\n{indian_advice}"
        
        return enhanced_response


class IndianFinanceBot(FinancialRAGChatbot):
    """Indian Financial Advisor Chatbot with enhanced capabilities"""
    
    def __init__(self, model_type: str = "openai", api_key: Optional[str] = None):
        # Use Indian RAG engine
        self.rag_engine = IndianFinancialRAGEngine(model_type=model_type, api_key=api_key)
        self.conversation_history = []
        self.user_progress = {
            'questions_asked': 0,
            'topics_covered': set(),
            'knowledge_level': 'beginner',
            'coins_earned': 0
        }
    
    def chat(self, message: str, user_profile: Optional[Dict] = None) -> Dict:
        """Enhanced chat with gamification and Indian context"""
        
        # Track progress
        self.user_progress['questions_asked'] += 1
        
        # Detect topic
        topic = self._detect_topic(message)
        if topic:
            self.user_progress['topics_covered'].add(topic)
        
        # Award coins for engagement
        coins_earned = self._calculate_coins(message, topic)
        self.user_progress['coins_earned'] += coins_earned
        
        # Get response from RAG engine
        relevant_docs = self.rag_engine.retrieve_relevant_context(message, top_k=3)
        response = self.rag_engine.generate_response(message, relevant_docs, user_profile)
        
        # Add gamification message
        if coins_earned > 0:
            response += f"\n\n🪙 **You earned {coins_earned} FinCoins!** Total: {self.user_progress['coins_earned']} coins"
        
        # Add progress tracking
        if self.user_progress['questions_asked'] % 5 == 0:
            response += f"\n\n📈 **Your Learning Progress:**"
            response += f"\n• Questions explored: {self.user_progress['questions_asked']}"
            response += f"\n• Topics mastered: {len(self.user_progress['topics_covered'])}/12"
            response += f"\n• Knowledge level: {self._get_knowledge_level()}"
        
        # Extract structured information
        recommendations = self._extract_recommendations(response)
        action_items = self._extract_action_items(response)
        
        # Store in conversation history
        self.conversation_history.append({
            'user': message,
            'assistant': response,
            'timestamp': datetime.now().isoformat(),
            'context_used': [doc.get('title', 'Document') for doc in relevant_docs],
            'topic': topic,
            'coins_earned': coins_earned
        })
        
        return {
            'response': response,
            'recommendations': recommendations,
            'action_items': action_items,
            'sources': relevant_docs,
            'confidence': self._calculate_confidence(relevant_docs),
            'progress': self.user_progress,
            'coins_earned': coins_earned
        }
    
    def _detect_topic(self, message: str) -> Optional[str]:
        """Detect the financial topic from message"""
        topic_keywords = {
            'sip': ['sip', 'systematic', 'monthly investment'],
            'tax': ['tax', 'income tax', '80c', 'deduction'],
            'insurance': ['insurance', 'term plan', 'health insurance'],
            'retirement': ['retirement', 'pension', 'nps', 'retire'],
            'debt': ['loan', 'emi', 'debt', 'credit card'],
            'investment': ['invest', 'mutual fund', 'stocks', 'equity'],
            'emergency': ['emergency', 'emergency fund'],
            'budget': ['budget', 'expense', 'saving'],
            'gold': ['gold', 'sgb', 'sovereign'],
            'real_estate': ['property', 'real estate', 'home loan']
        }
        
        message_lower = message.lower()
        for topic, keywords in topic_keywords.items():
            if any(keyword in message_lower for keyword in keywords):
                return topic
        return None
    
    def _calculate_coins(self, message: str, topic: str) -> int:
        """Calculate coins earned for asking questions"""
        coins = 10  # Base coins for any question
        
        # Bonus for specific topics (encouraging comprehensive learning)
        if topic and topic not in self.user_progress['topics_covered']:
            coins += 20  # First time exploring a topic
        
        # Bonus for complex questions
        if len(message.split()) > 15:
            coins += 5
        
        # Bonus for calculation questions
        if any(word in message.lower() for word in ['calculate', 'how much', 'required']):
            coins += 10
        
        return coins
    
    def _get_knowledge_level(self) -> str:
        """Determine user's knowledge level based on progress"""
        questions = self.user_progress['questions_asked']
        topics = len(self.user_progress['topics_covered'])
        
        if questions < 10:
            return "🌱 Beginner"
        elif questions < 25 and topics < 5:
            return "📚 Learning"
        elif questions < 50 and topics < 8:
            return "💡 Intermediate"
        elif topics >= 8:
            return "🎓 Advanced"
        else:
            return "🏆 Expert"
    
    def get_learning_dashboard(self) -> Dict:
        """Get user's learning dashboard"""
        return {
            'total_questions': self.user_progress['questions_asked'],
            'topics_explored': list(self.user_progress['topics_covered']),
            'topics_remaining': 12 - len(self.user_progress['topics_covered']),
            'knowledge_level': self._get_knowledge_level(),
            'coins': self.user_progress['coins_earned'],
            'achievements': self._get_achievements(),
            'next_milestone': self._get_next_milestone()
        }
    
    def _get_achievements(self) -> List[str]:
        """Get user achievements"""
        achievements = []
        
        if self.user_progress['questions_asked'] >= 1:
            achievements.append("🎯 First Question")
        if self.user_progress['questions_asked'] >= 10:
            achievements.append("💬 Curious Learner")
        if len(self.user_progress['topics_covered']) >= 5:
            achievements.append("🌟 Topic Explorer")
        if self.user_progress['coins_earned'] >= 100:
            achievements.append("🪙 Coin Collector")
        if 'sip' in self.user_progress['topics_covered']:
            achievements.append("📈 SIP Starter")
        if 'tax' in self.user_progress['topics_covered']:
            achievements.append("💰 Tax Saver")
        
        return achievements
    
    def _get_next_milestone(self) -> str:
        """Get next learning milestone"""
        questions = self.user_progress['questions_asked']
        topics = len(self.user_progress['topics_covered'])
        
        if questions < 10:
            return f"Ask {10 - questions} more questions to become a Curious Learner"
        elif topics < 5:
            return f"Explore {5 - topics} more topics to become a Topic Explorer"
        elif topics < 12:
            return f"Master all {12 - topics} remaining topics"
        else:
            return "You're a Finance Expert! Keep learning and helping others"