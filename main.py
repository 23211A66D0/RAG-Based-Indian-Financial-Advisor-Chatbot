#!/usr/bin/env python3
"""
Indian Financial Advisor Chatbot - Main Entry Point
A RAG-enhanced chatbot specialized for Indian financial context
"""

import os
import sys
from dotenv import load_dotenv

def check_dependencies():
    """Check if all required dependencies are installed"""
    required_packages = {
        'flask': 'Flask',
        'flask_cors': 'flask-cors',
        'numpy': 'numpy',
        'dotenv': 'python-dotenv'
    }
    
    # Optional advanced packages (comment out for basic demo)
    optional_packages = {
        'sentence_transformers': 'sentence-transformers',
        'faiss': 'faiss-cpu',
        'rank_bm25': 'rank-bm25',
        'transformers': 'transformers',
        'torch': 'torch',
        'pandas': 'pandas'
    }
    
    missing_packages = []
    for module, package in required_packages.items():
        try:
            __import__(module)
        except ImportError:
            missing_packages.append(package)
    
    if missing_packages:
        print("❌ Missing required packages:")
        for package in missing_packages:
            print(f"   - {package}")
        print("\n📦 To install missing packages, run:")
        print(f"   pip install {' '.join(missing_packages)}")
        return False
    
    # Check optional packages
    missing_optional = []
    for module, package in optional_packages.items():
        try:
            __import__(module)
        except ImportError:
            missing_optional.append(package)
    
    if missing_optional:
        print("ℹ️  Optional packages not found (advanced features disabled):")
        for package in missing_optional:
            print(f"   - {package}")
        print("\n💡 For advanced RAG features, install optional packages:")
        print(f"   pip install {' '.join(missing_optional)}")
        print("\n✅ Basic features will work without these packages")
    
    return True

def main():
    """Main function to start the chatbot application"""
    
    # ASCII Art Banner
    print("""
    ╔═══════════════════════════════════════════════════════════════╗
    ║                                                               ║
    ║     🏦  Indian Financial Advisor Chatbot  💰                ║
    ║                                                               ║
    ║     Powered by RAG + AI | Built for Young Indians            ║
    ║                                                               ║
    ╚═══════════════════════════════════════════════════════════════╝
    """)
    
    # Check dependencies
    print("🔍 Checking dependencies...")
    if not check_dependencies():
        sys.exit(1)
    
    # Load environment variables
    load_dotenv()
    
    # Check for OpenAI API key
    api_key = os.getenv('OPENAI_API_KEY')
    if api_key and api_key != 'your_openai_api_key_here':
        print("✅ OpenAI API key found - Using GPT for enhanced responses")
        model_type = "openai"
    else:
        print("ℹ️  No OpenAI API key found - Using local models")
        print("💡 Tip: Add your OpenAI API key to .env for better responses")
        model_type = "local"
    
    # Import the Flask app
    try:
        from app_rag import app
        
        print("\n✅ All systems ready!")
        print("\n🚀 Starting server...")
        print("📱 Open your browser and navigate to: http://localhost:5000")
        print("📊 API documentation available at: http://localhost:5000/api/docs")
        print("\n💡 Press Ctrl+C to stop the server\n")
        
        # Run the Flask app
        app.run(
            host='0.0.0.0',
            port=5000,
            debug=True,
            use_reloader=False  # Disable reloader in debug mode to prevent double initialization
        )
        
    except ImportError as e:
        print(f"\n❌ Error importing application modules: {e}")
        print("Please ensure all files are in place and dependencies are installed.")
        sys.exit(1)
    except Exception as e:
        print(f"\n❌ An error occurred: {e}")
        sys.exit(1)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n👋 Shutting down gracefully...")
        print("Thank you for using Indian Financial Advisor Chatbot!")
        sys.exit(0)