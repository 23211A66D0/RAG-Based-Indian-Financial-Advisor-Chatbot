"""
RAG (Retrieval-Augmented Generation) Engine for Financial Advisor Chatbot
Implements vector search, document retrieval, and context-aware generation
"""

import os
import json
import numpy as np
from typing import List, Dict, Any, Optional, Tuple
from datetime import datetime
import hashlib
import pickle
from pathlib import Path

# Vector similarity and embeddings
from sentence_transformers import SentenceTransformer
import faiss
from rank_bm25 import BM25Okapi
import tiktoken

# For LLM integration
import openai
from transformers import pipeline, AutoTokenizer, AutoModelForCausalLM
import torch

class FinancialKnowledgeBase:
    """Manages financial documents and knowledge for RAG"""
    
    def __init__(self):
        self.documents = []
        self.load_financial_knowledge()
    
    def load_financial_knowledge(self):
        """Load pre-defined financial knowledge"""
        self.documents = [
            # Investment Knowledge
            {
                "id": "inv_001",
                "category": "investment",
                "title": "Stock Market Basics",
                "content": """Stocks represent ownership in companies. When you buy stocks, you become a shareholder. 
                Stock prices fluctuate based on company performance, market conditions, and investor sentiment. 
                Key metrics include P/E ratio, market cap, dividend yield, and earnings per share. 
                Diversification across sectors reduces risk. Long-term investing typically outperforms short-term trading.
                Consider index funds for broad market exposure with lower fees.""",
                "metadata": {"risk_level": "high", "suitable_for": "growth investors"}
            },
            {
                "id": "inv_002",
                "category": "investment",
                "title": "Bond Investments",
                "content": """Bonds are debt securities that pay fixed interest over time. They're generally safer than stocks 
                but offer lower returns. Government bonds are the safest, followed by corporate bonds. 
                Bond prices move inversely to interest rates. Duration measures interest rate sensitivity. 
                Bonds provide steady income and portfolio stability. Consider bond ladders for consistent cash flow.
                High-yield bonds offer more income but carry higher default risk.""",
                "metadata": {"risk_level": "low-medium", "suitable_for": "conservative investors"}
            },
            {
                "id": "inv_003",
                "category": "investment",
                "title": "Mutual Funds and ETFs",
                "content": """Mutual funds pool money from multiple investors to buy diversified portfolios. 
                ETFs (Exchange-Traded Funds) trade like stocks but hold baskets of securities. 
                Both offer instant diversification. ETFs typically have lower fees and tax efficiency. 
                Index funds track market indices passively. Active funds try to beat the market but charge higher fees.
                Consider expense ratios, past performance, and fund objectives when selecting funds.""",
                "metadata": {"risk_level": "varies", "suitable_for": "all investors"}
            },
            
            # Retirement Planning
            {
                "id": "ret_001",
                "category": "retirement",
                "title": "401(k) Plans",
                "content": """401(k) plans are employer-sponsored retirement accounts with tax advantages. 
                Traditional 401(k) contributions are pre-tax, reducing current taxable income. 
                Roth 401(k) uses after-tax dollars but withdrawals are tax-free in retirement. 
                Many employers offer matching contributions - this is free money you should maximize. 
                Annual contribution limits for 2024 are $23,000, with $7,500 catch-up for those 50+.
                Vesting schedules determine when employer contributions become yours.""",
                "metadata": {"tax_advantaged": True, "employer_benefit": True}
            },
            {
                "id": "ret_002",
                "category": "retirement",
                "title": "IRA Accounts",
                "content": """Individual Retirement Accounts (IRAs) offer tax advantages for retirement savings. 
                Traditional IRAs provide tax-deductible contributions but taxable withdrawals. 
                Roth IRAs use after-tax contributions but offer tax-free qualified withdrawals. 
                Annual contribution limits are $7,000 for 2024, with $1,000 catch-up for 50+. 
                Required Minimum Distributions (RMDs) start at age 73 for traditional IRAs.
                Roth IRAs have no RMDs and can be passed to heirs tax-free.""",
                "metadata": {"tax_advantaged": True, "individual_account": True}
            },
            
            # Budgeting and Saving
            {
                "id": "bud_001",
                "category": "budgeting",
                "title": "50/30/20 Budget Rule",
                "content": """The 50/30/20 rule is a simple budgeting framework. Allocate 50% of after-tax income to needs 
                (housing, utilities, groceries, insurance). Spend 30% on wants (entertainment, dining out, hobbies). 
                Save 20% for financial goals and debt repayment. Adjust percentages based on your situation. 
                High-cost areas may require 60% for needs. Focus on increasing the savings percentage over time.
                Track spending monthly to ensure you stay within allocations.""",
                "metadata": {"difficulty": "beginner", "flexibility": "high"}
            },
            {
                "id": "bud_002",
                "category": "budgeting",
                "title": "Emergency Fund Strategy",
                "content": """An emergency fund protects against unexpected expenses and job loss. 
                Target 3-6 months of essential expenses. Start with $1,000 as an initial goal. 
                Keep funds in high-yield savings accounts for easy access and some growth. 
                Single-income households need larger emergency funds. Consider 9-12 months if self-employed.
                Don't invest emergency funds in stocks or other volatile assets. Replenish after any use.""",
                "metadata": {"priority": "high", "liquidity": "high"}
            },
            
            # Debt Management
            {
                "id": "debt_001",
                "category": "debt",
                "title": "Debt Avalanche Method",
                "content": """The debt avalanche method prioritizes high-interest debt first. List all debts by interest rate. 
                Pay minimums on all debts, then put extra money toward the highest-rate debt. 
                This mathematically minimizes total interest paid. Credit cards often have highest rates (15-25%). 
                Once the highest-rate debt is paid, move to the next highest. This saves the most money long-term.
                Requires discipline as progress may feel slow initially.""",
                "metadata": {"efficiency": "highest", "savings": "maximum"}
            },
            {
                "id": "debt_002",
                "category": "debt",
                "title": "Debt Snowball Method",
                "content": """The debt snowball method prioritizes smallest balances first for psychological wins. 
                List debts from smallest to largest balance. Pay minimums on all, extra on smallest. 
                Quick wins build momentum and motivation. Each paid-off debt frees up more money for the next. 
                May pay more interest than avalanche method but success rate is often higher.
                Best for those who need motivation to stick with debt repayment.""",
                "metadata": {"motivation": "high", "psychological_benefit": "high"}
            },
            
            # Tax Planning
            {
                "id": "tax_001",
                "category": "tax",
                "title": "Tax-Advantaged Investing",
                "content": """Maximize tax-advantaged accounts before taxable investing. 401(k), IRA, and HSA contributions 
                reduce taxable income. Long-term capital gains (assets held >1 year) are taxed at lower rates. 
                Tax-loss harvesting offsets gains with losses. Municipal bonds offer tax-free interest for high earners.
                Asset location matters: hold tax-inefficient investments in tax-advantaged accounts.
                Consider qualified dividends and index funds for tax efficiency.""",
                "metadata": {"complexity": "intermediate", "impact": "high"}
            },
            
            # Risk Management
            {
                "id": "risk_001",
                "category": "risk",
                "title": "Insurance Planning",
                "content": """Insurance protects against catastrophic financial losses. Health insurance is essential - 
                medical bills are the leading cause of bankruptcy. Life insurance protects dependents if you die. 
                Term life is affordable; whole life combines insurance with investment. Disability insurance replaces 
                income if you can't work. Homeowners/renters insurance protects property. Umbrella policies provide 
                extra liability coverage. Review coverage annually and after major life changes.""",
                "metadata": {"importance": "critical", "review_frequency": "annual"}
            },
            
            # Financial Goals
            {
                "id": "goal_001",
                "category": "goals",
                "title": "SMART Financial Goals",
                "content": """Set SMART financial goals: Specific, Measurable, Achievable, Relevant, Time-bound. 
                Instead of 'save more money', set 'save $500 monthly for house down payment by December 2025'. 
                Break large goals into milestones. Automate savings for consistency. Review and adjust quarterly. 
                Prioritize goals: emergency fund, high-interest debt, retirement, then other goals.
                Celebrate achievements to maintain motivation. Write goals down and track progress visually.""",
                "metadata": {"framework": "SMART", "success_factor": "high"}
            }
        ]
    
    def add_document(self, document: Dict):
        """Add a new document to the knowledge base"""
        if 'id' not in document:
            document['id'] = hashlib.md5(document['content'].encode()).hexdigest()[:8]
        self.documents.append(document)
    
    def get_all_documents(self) -> List[Dict]:
        """Get all documents in the knowledge base"""
        return self.documents
    
    def search_by_category(self, category: str) -> List[Dict]:
        """Search documents by category"""
        return [doc for doc in self.documents if doc.get('category') == category]


class RAGEngine:
    """Main RAG engine for retrieval and generation"""
    
    def __init__(self, model_type: str = "local", api_key: Optional[str] = None):
        """
        Initialize RAG engine
        Args:
            model_type: 'local' for local models, 'openai' for OpenAI API, 'huggingface' for HF models
            api_key: API key for external services
        """
        self.model_type = model_type
        self.api_key = api_key
        
        # Initialize knowledge base
        self.knowledge_base = FinancialKnowledgeBase()
        
        # Initialize embedding model
        print("Loading embedding model...")
        self.embedding_model = SentenceTransformer('all-MiniLM-L6-v2')
        
        # Initialize vector store
        self.vector_store = None
        self.document_embeddings = []
        self.documents = []
        
        # Initialize BM25 for hybrid search
        self.bm25 = None
        
        # Initialize generation model based on type
        self.generation_model = None
        self.tokenizer = None
        self._initialize_generation_model()
        
        # Build vector index
        self._build_vector_index()
    
    def _initialize_generation_model(self):
        """Initialize the generation model based on configuration"""
        if self.model_type == "openai" and self.api_key:
            openai.api_key = self.api_key
            self.generation_model = "gpt-3.5-turbo"
            print("Using OpenAI GPT-3.5-turbo for generation")
            
        elif self.model_type == "local":
            # Use a smaller local model for efficiency
            print("Loading local generation model...")
            try:
                # Try to use GPT-2 small for local generation
                from transformers import GPT2LMHeadModel, GPT2Tokenizer
                
                model_name = "gpt2"  # Small GPT-2 model
                self.tokenizer = GPT2Tokenizer.from_pretrained(model_name)
                self.generation_model = GPT2LMHeadModel.from_pretrained(model_name)
                
                # Set pad token
                self.tokenizer.pad_token = self.tokenizer.eos_token
                
                print(f"Loaded {model_name} for local generation")
            except Exception as e:
                print(f"Could not load local model: {e}")
                print("Falling back to template-based generation")
                self.generation_model = None
                
        else:
            print("Using template-based generation (no LLM)")
            self.generation_model = None
    
    def _build_vector_index(self):
        """Build FAISS vector index from documents"""
        print("Building vector index...")
        
        # Get all documents
        all_docs = self.knowledge_base.get_all_documents()
        
        if not all_docs:
            print("No documents to index")
            return
        
        # Extract text for embedding
        texts = [doc['content'] for doc in all_docs]
        self.documents = all_docs
        
        # Create embeddings
        print(f"Creating embeddings for {len(texts)} documents...")
        self.document_embeddings = self.embedding_model.encode(texts)
        
        # Build FAISS index
        dimension = self.document_embeddings.shape[1]
        self.vector_store = faiss.IndexFlatL2(dimension)
        self.vector_store.add(self.document_embeddings.astype('float32'))
        
        # Build BM25 index for hybrid search
        tokenized_docs = [doc['content'].lower().split() for doc in all_docs]
        self.bm25 = BM25Okapi(tokenized_docs)
        
        print(f"Vector index built with {len(all_docs)} documents")
    
    def retrieve_relevant_context(self, query: str, top_k: int = 3, 
                                 use_hybrid: bool = True) -> List[Dict]:
        """
        Retrieve relevant documents for the query
        Args:
            query: User's question
            top_k: Number of documents to retrieve
            use_hybrid: Whether to use hybrid search (vector + BM25)
        """
        if not self.vector_store:
            return []
        
        relevant_docs = []
        
        # Vector search
        query_embedding = self.embedding_model.encode([query])
        distances, indices = self.vector_store.search(
            query_embedding.astype('float32'), min(top_k * 2, len(self.documents))
        )
        
        vector_results = [(self.documents[idx], 1.0 / (1.0 + distances[0][i])) 
                         for i, idx in enumerate(indices[0])]
        
        if use_hybrid and self.bm25:
            # BM25 search
            tokenized_query = query.lower().split()
            bm25_scores = self.bm25.get_scores(tokenized_query)
            bm25_results = [(self.documents[i], score) 
                           for i, score in enumerate(bm25_scores)]
            bm25_results.sort(key=lambda x: x[1], reverse=True)
            bm25_results = bm25_results[:top_k * 2]
            
            # Combine scores (hybrid search)
            doc_scores = {}
            
            # Add vector search scores
            for doc, score in vector_results:
                doc_id = doc['id']
                doc_scores[doc_id] = {'doc': doc, 'score': score * 0.7}  # 70% weight
            
            # Add BM25 scores
            for doc, score in bm25_results:
                doc_id = doc['id']
                if doc_id in doc_scores:
                    doc_scores[doc_id]['score'] += score * 0.3  # 30% weight
                else:
                    doc_scores[doc_id] = {'doc': doc, 'score': score * 0.3}
            
            # Sort by combined score
            sorted_docs = sorted(doc_scores.values(), 
                               key=lambda x: x['score'], reverse=True)
            relevant_docs = [item['doc'] for item in sorted_docs[:top_k]]
        else:
            # Use only vector search results
            relevant_docs = [doc for doc, _ in vector_results[:top_k]]
        
        return relevant_docs
    
    def generate_response(self, query: str, context: List[Dict], 
                         user_profile: Optional[Dict] = None) -> str:
        """
        Generate a response using retrieved context
        Args:
            query: User's question
            context: Retrieved relevant documents
            user_profile: User's profile for personalization
        """
        
        # Prepare context string
        context_text = "\n\n".join([
            f"[{doc.get('title', 'Document')}]\n{doc['content']}" 
            for doc in context
        ])
        
        # Prepare user profile context
        profile_text = ""
        if user_profile:
            profile_text = f"""
User Profile:
- Age: {user_profile.get('age', 'Unknown')}
- Risk Tolerance: {user_profile.get('risk_tolerance', 'Moderate')}
- Income Level: {user_profile.get('income_level', 'Medium')}
- Investment Goals: {', '.join(user_profile.get('investment_goals', []))}
"""
        
        # Generate response based on model type
        if self.model_type == "openai" and self.api_key:
            response = self._generate_openai_response(query, context_text, profile_text)
            
        elif self.generation_model and self.tokenizer:
            response = self._generate_local_response(query, context_text, profile_text)
            
        else:
            # Fallback to template-based generation
            response = self._generate_template_response(query, context, user_profile)
        
        return response
    
    def _generate_openai_response(self, query: str, context: str, profile: str) -> str:
        """Generate response using OpenAI API"""
        try:
            prompt = f"""You are a helpful financial advisor. Use the following context to answer the user's question.
            
Context:
{context}

{profile}

User Question: {query}

Provide a comprehensive, personalized answer based on the context and user profile. 
Include specific recommendations and actionable advice."""
            
            response = openai.chat.completions.create(
                model=self.generation_model,
                messages=[
                    {"role": "system", "content": "You are a knowledgeable financial advisor."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=500,
                temperature=0.7
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error with OpenAI API: {e}")
            return self._generate_template_response(query, [], None)
    
    def _generate_local_response(self, query: str, context: str, profile: str) -> str:
        """Generate response using local model"""
        try:
            # Prepare prompt
            prompt = f"""Financial Advice:
Question: {query}

Based on the following information:
{context[:500]}  # Limit context length for local models

Answer: """
            
            # Tokenize input
            inputs = self.tokenizer.encode(prompt, return_tensors='pt', 
                                         max_length=512, truncation=True)
            
            # Generate response
            with torch.no_grad():
                outputs = self.generation_model.generate(
                    inputs,
                    max_length=inputs.shape[1] + 150,
                    num_return_sequences=1,
                    temperature=0.8,
                    pad_token_id=self.tokenizer.eos_token_id,
                    do_sample=True,
                    top_p=0.9
                )
            
            # Decode response
            response = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            # Extract only the generated part
            response = response[len(prompt):].strip()
            
            return response if response else self._generate_template_response(query, [], None)
            
        except Exception as e:
            print(f"Error with local generation: {e}")
            return self._generate_template_response(query, [], None)
    
    def _generate_template_response(self, query: str, context: List[Dict], 
                                   user_profile: Optional[Dict]) -> str:
        """Generate template-based response when LLM is not available"""
        
        if not context:
            return "I understand you have a financial question. While I don't have specific information on that topic in my knowledge base, I recommend consulting with a qualified financial advisor for personalized advice."
        
        # Build response from context
        response_parts = []
        
        # Introduction
        response_parts.append(f"Based on your question about '{query}', here's what I can share:\n")
        
        # Add relevant information from context
        for i, doc in enumerate(context[:2], 1):
            title = doc.get('title', f'Point {i}')
            content = doc.get('content', '')
            
            # Extract key sentences
            sentences = content.split('. ')[:3]  # First 3 sentences
            summary = '. '.join(sentences) + '.'
            
            response_parts.append(f"\n**{title}:**\n{summary}")
        
        # Add personalized recommendations if profile exists
        if user_profile:
            risk = user_profile.get('risk_tolerance', 'moderate')
            age = user_profile.get('age', 30)
            
            response_parts.append(f"\n\n**Personalized Recommendation:**")
            
            if risk == 'conservative':
                response_parts.append("Given your conservative risk profile, focus on stable, low-risk investments like bonds and high-yield savings accounts.")
            elif risk == 'aggressive':
                response_parts.append(f"With your aggressive risk tolerance and age ({age}), you can consider higher-risk, higher-reward investments like growth stocks and sector ETFs.")
            else:
                response_parts.append("With a moderate risk profile, consider a balanced portfolio of stocks and bonds, such as a 60/40 allocation.")
        
        # Add action items
        response_parts.append("\n\n**Next Steps:**")
        response_parts.append("1. Review your current financial situation")
        response_parts.append("2. Set clear, measurable financial goals")
        response_parts.append("3. Consider speaking with a financial advisor for personalized guidance")
        
        return '\n'.join(response_parts)
    
    def add_user_document(self, content: str, metadata: Optional[Dict] = None):
        """Add a user-provided document to the knowledge base"""
        doc = {
            'id': hashlib.md5(content.encode()).hexdigest()[:8],
            'content': content,
            'category': 'user_provided',
            'timestamp': datetime.now().isoformat()
        }
        
        if metadata:
            doc.update(metadata)
        
        self.knowledge_base.add_document(doc)
        
        # Rebuild index
        self._build_vector_index()
    
    def save_index(self, path: str = "data/rag_index.pkl"):
        """Save the vector index and documents"""
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        
        with open(path, 'wb') as f:
            pickle.dump({
                'documents': self.documents,
                'embeddings': self.document_embeddings,
                'knowledge_base': self.knowledge_base.documents
            }, f)
        
        # Save FAISS index
        if self.vector_store:
            faiss.write_index(self.vector_store, path.replace('.pkl', '.faiss'))
    
    def load_index(self, path: str = "data/rag_index.pkl"):
        """Load saved vector index and documents"""
        if os.path.exists(path):
            with open(path, 'rb') as f:
                data = pickle.load(f)
                self.documents = data['documents']
                self.document_embeddings = data['embeddings']
                self.knowledge_base.documents = data['knowledge_base']
            
            # Load FAISS index
            faiss_path = path.replace('.pkl', '.faiss')
            if os.path.exists(faiss_path):
                self.vector_store = faiss.read_index(faiss_path)
                
            # Rebuild BM25
            tokenized_docs = [doc['content'].lower().split() for doc in self.documents]
            self.bm25 = BM25Okapi(tokenized_docs)


class FinancialRAGChatbot:
    """High-level chatbot interface with RAG capabilities"""
    
    def __init__(self, model_type: str = "local", api_key: Optional[str] = None):
        """
        Initialize RAG-powered chatbot
        Args:
            model_type: 'local', 'openai', or 'huggingface'
            api_key: API key if using external services
        """
        self.rag_engine = RAGEngine(model_type=model_type, api_key=api_key)
        self.conversation_history = []
    
    def chat(self, message: str, user_profile: Optional[Dict] = None) -> Dict:
        """
        Process user message and generate response
        Args:
            message: User's message
            user_profile: User profile for personalization
        Returns:
            Dictionary with response and metadata
        """
        
        # Retrieve relevant context
        relevant_docs = self.rag_engine.retrieve_relevant_context(message, top_k=3)
        
        # Generate response
        response = self.rag_engine.generate_response(message, relevant_docs, user_profile)
        
        # Extract key information for structured response
        recommendations = self._extract_recommendations(response)
        action_items = self._extract_action_items(response)
        
        # Store in conversation history
        self.conversation_history.append({
            'user': message,
            'assistant': response,
            'timestamp': datetime.now().isoformat(),
            'context_used': [doc.get('title', 'Document') for doc in relevant_docs]
        })
        
        return {
            'response': response,
            'recommendations': recommendations,
            'action_items': action_items,
            'sources': relevant_docs,
            'confidence': self._calculate_confidence(relevant_docs)
        }
    
    def _extract_recommendations(self, text: str) -> List[str]:
        """Extract recommendations from response text"""
        recommendations = []
        
        # Look for recommendation patterns
        patterns = [
            r'recommend[s]?\s+(.+?)(?:\.|;|\n)',
            r'suggest[s]?\s+(.+?)(?:\.|;|\n)',
            r'consider\s+(.+?)(?:\.|;|\n)',
            r'should\s+(.+?)(?:\.|;|\n)'
        ]
        
        import re
        for pattern in patterns:
            matches = re.findall(pattern, text, re.IGNORECASE)
            recommendations.extend(matches[:2])  # Limit to 2 per pattern
        
        return recommendations[:5]  # Return top 5 recommendations
    
    def _extract_action_items(self, text: str) -> List[str]:
        """Extract action items from response text"""
        action_items = []
        
        # Look for numbered lists or action patterns
        import re
        
        # Find numbered items
        numbered_pattern = r'\d+[\.\)]\s+(.+?)(?:\n|$)'
        matches = re.findall(numbered_pattern, text)
        action_items.extend(matches)
        
        # Find bullet points
        bullet_pattern = r'[-•]\s+(.+?)(?:\n|$)'
        matches = re.findall(bullet_pattern, text)
        action_items.extend(matches)
        
        return action_items[:5]  # Return top 5 action items
    
    def _calculate_confidence(self, relevant_docs: List[Dict]) -> float:
        """Calculate confidence score based on retrieved documents"""
        if not relevant_docs:
            return 0.0
        
        # Simple confidence based on number and relevance of documents
        base_confidence = min(len(relevant_docs) * 0.3, 0.9)
        
        # Adjust based on document categories matching
        # (in production, this would be more sophisticated)
        return round(base_confidence, 2)
    
    def add_knowledge(self, content: str, metadata: Optional[Dict] = None):
        """Add new knowledge to the chatbot"""
        self.rag_engine.add_user_document(content, metadata)
    
    def get_conversation_history(self) -> List[Dict]:
        """Get conversation history"""
        return self.conversation_history
    
    def clear_history(self):
        """Clear conversation history"""
        self.conversation_history = []
    
    def save_state(self, path: str = "data/chatbot_state.pkl"):
        """Save chatbot state"""
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        
        with open(path, 'wb') as f:
            pickle.dump({
                'conversation_history': self.conversation_history
            }, f)
        
        # Save RAG index
        self.rag_engine.save_index()
    
    def load_state(self, path: str = "data/chatbot_state.pkl"):
        """Load chatbot state"""
        if os.path.exists(path):
            with open(path, 'rb') as f:
                data = pickle.load(f)
                self.conversation_history = data.get('conversation_history', [])
        
        # Load RAG index
        self.rag_engine.load_index()