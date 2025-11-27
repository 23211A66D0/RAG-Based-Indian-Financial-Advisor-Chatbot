#!/usr/bin/env python
"""
Installation helper for RAG dependencies
Installs required packages for the enhanced Financial Advisor Chatbot
"""

import subprocess
import sys
import os

def install_package(package):
    """Install a package using pip"""
    try:
        print(f"Installing {package}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", package])
        print(f"✓ {package} installed successfully")
        return True
    except subprocess.CalledProcessError:
        print(f"✗ Failed to install {package}")
        return False

def main():
    print("="*60)
    print("Financial Advisor Chatbot - RAG Dependencies Installer")
    print("="*60)
    print("\nThis will install packages required for RAG and Generative AI features.")
    print("\nPackages to install:")
    
    # List of essential RAG packages
    packages = [
        "sentence-transformers",  # For embeddings
        "faiss-cpu",             # For vector search
        "rank-bm25",             # For hybrid search
        "transformers",          # For generative models
        "torch",                 # PyTorch for models
        "pandas",                # Data processing
        "python-dotenv"          # Environment variables
    ]
    
    # Optional packages
    optional_packages = [
        "openai",                # For OpenAI API (optional)
        "tiktoken"               # Token counting (optional)
    ]
    
    print("\nEssential packages:")
    for pkg in packages:
        print(f"  • {pkg}")
    
    print("\nOptional packages (for enhanced features):")
    for pkg in optional_packages:
        print(f"  • {pkg}")
    
    response = input("\nDo you want to proceed with installation? (y/n): ")
    if response.lower() != 'y':
        print("Installation cancelled.")
        return
    
    print("\n" + "-"*60)
    print("Installing essential packages...")
    print("-"*60)
    
    success_count = 0
    failed_packages = []
    
    for package in packages:
        if install_package(package):
            success_count += 1
        else:
            failed_packages.append(package)
    
    print("\n" + "-"*60)
    print("Installing optional packages...")
    print("-"*60)
    
    for package in optional_packages:
        install_package(package)  # Don't count as failures if optional packages fail
    
    print("\n" + "="*60)
    print("Installation Summary")
    print("="*60)
    print(f"✓ Successfully installed: {success_count}/{len(packages)} essential packages")
    
    if failed_packages:
        print(f"✗ Failed to install: {', '.join(failed_packages)}")
        print("\nTo manually install failed packages, run:")
        for pkg in failed_packages:
            print(f"  pip install {pkg}")
    else:
        print("\n✅ All essential packages installed successfully!")
    
    # Create .env file if it doesn't exist
    if not os.path.exists('.env'):
        print("\n" + "-"*60)
        print("Creating .env file...")
        with open('.env', 'w') as f:
            f.write("# Environment Configuration\n")
            f.write("SECRET_KEY=your-secret-key-here\n")
            f.write("\n# Optional: Add your OpenAI API key for enhanced AI capabilities\n")
            f.write("# OPENAI_API_KEY=your-openai-api-key-here\n")
        print("✓ Created .env file (remember to update with your keys)")
    
    print("\n" + "="*60)
    print("Setup Complete!")
    print("="*60)
    print("\nTo run the enhanced chatbot with RAG:")
    print("  python app_rag.py")
    print("\nOr to run the basic version:")
    print("  python run.py")
    print("\nFor best performance with local models, consider:")
    print("  • Having at least 4GB RAM available")
    print("  • Using GPU acceleration if available")
    print("\nVisit http://localhost:5000 after starting the server")

if __name__ == "__main__":
    main()