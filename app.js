// Financial Advisor Chatbot - Frontend JavaScript

// Global variables
let userProfile = {};
let chatHistory = [];
let isTyping = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    loadMarketData();
    setInterval(loadMarketData, 60000); // Update market data every minute
});

function initializeApp() {
    // Load user profile if exists
    loadUserProfile();
    
    // Set up event listeners
    setupEventListeners();
    
    // Focus on input
    document.getElementById('chatInput').focus();
}

function setupEventListeners() {
    // Close modal when clicking outside
    window.onclick = (event) => {
        if (event.target.className === 'modal') {
            event.target.style.display = 'none';
        }
    };
}

// Chat Functions
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessageToChat('user', message);
    
    // Clear input
    input.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Send message to backend
    fetch('/api/chat', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: message })
    })
    .then(response => response.json())
    .then(data => {
        hideTypingIndicator();
        
        if (data.status === 'success') {
            addMessageToChat('bot', data.message, data.data);
            
            // Show suggestions if available
            if (data.suggestions && data.suggestions.length > 0) {
                showSuggestions(data.suggestions);
            }
        } else {
            addMessageToChat('bot', 'Sorry, I encountered an error. Please try again.');
        }
    })
    .catch(error => {
        hideTypingIndicator();
        console.error('Error:', error);
        addMessageToChat('bot', 'Sorry, I couldn\'t connect to the server. Please check your connection.');
    });
}

function sendQuickMessage(message) {
    document.getElementById('chatInput').value = message;
    sendMessage();
}

function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

function addMessageToChat(type, message, data) {
    const chatMessages = document.getElementById('chatMessages');
    
    // Remove welcome message if it exists
    const welcomeMessage = chatMessages.querySelector('.welcome-message');
    if (welcomeMessage) {
        welcomeMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = type === 'user' ? 
        '<i class="fas fa-user"></i>' : 
        '<i class="fas fa-robot"></i>';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    // Format message with line breaks and special formatting
    const formattedMessage = formatMessage(message);
    content.innerHTML = formattedMessage;
    
    // Add data visualization if present
    if (data) {
        const dataDiv = createDataVisualization(data);
        if (dataDiv) {
            content.appendChild(dataDiv);
        }
    }
    
    // Add timestamp
    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    content.appendChild(time);
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function formatMessage(message) {
    // Convert markdown-style formatting
    let formatted = message
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')  // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>')  // Italic
        .replace(/\n/g, '<br>')  // Line breaks
        .replace(/•/g, '&#8226;')  // Bullet points
        .replace(/(\d+\.)\s/g, '<br>$1 ');  // Numbered lists
    
    // Convert URLs to links
    formatted = formatted.replace(
        /(https?:\/\/[^\s]+)/g, 
        '<a href="$1" target="_blank" rel="noopener">$1</a>'
    );
    
    return formatted;
}

function createDataVisualization(data) {
    if (!data || Object.keys(data).length === 0) return null;
    
    const dataDiv = document.createElement('div');
    dataDiv.className = 'data-visualization';
    dataDiv.style.marginTop = '1rem';
    dataDiv.style.padding = '1rem';
    dataDiv.style.background = 'var(--background)';
    dataDiv.style.borderRadius = '0.5rem';
    
    // Handle different types of data
    if (data.allocation) {
        dataDiv.innerHTML = createAllocationChart(data.allocation);
    } else if (data.chart) {
        dataDiv.innerHTML = createChart(data.chart);
    } else {
        dataDiv.innerHTML = createDataTable(data);
    }
    
    return dataDiv;
}

function createAllocationChart(allocation) {
    let html = '<div class="allocation-chart">';
    html += '<h4 style="margin-bottom: 1rem;">Asset Allocation</h4>';
    
    for (const [asset, percentage] of Object.entries(allocation)) {
        html += `
            <div style="margin-bottom: 0.75rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.25rem;">
                    <span style="text-transform: capitalize;">${asset}</span>
                    <span>${percentage}%</span>
                </div>
                <div style="background: var(--border); height: 8px; border-radius: 4px; overflow: hidden;">
                    <div style="background: var(--primary-color); width: ${percentage}%; height: 100%; transition: width 0.5s;"></div>
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    return html;
}

function createDataTable(data) {
    let html = '<table style="width: 100%; border-collapse: collapse;">';
    
    for (const [key, value] of Object.entries(data)) {
        html += `
            <tr style="border-bottom: 1px solid var(--border);">
                <td style="padding: 0.5rem 0; text-transform: capitalize;">${key.replace(/_/g, ' ')}</td>
                <td style="padding: 0.5rem 0; text-align: right; font-weight: 600;">${value}</td>
            </tr>
        `;
    }
    
    html += '</table>';
    return html;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typingIndicator';
    typingDiv.className = 'message bot';
    typingDiv.innerHTML = `
        <div class="message-avatar"><i class="fas fa-robot"></i></div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function showSuggestions(suggestions) {
    const container = document.getElementById('suggestionsContainer');
    const suggestionsDiv = document.getElementById('suggestions');
    
    suggestionsDiv.innerHTML = '';
    
    suggestions.forEach(suggestion => {
        const btn = document.createElement('button');
        btn.className = 'suggestion-btn';
        btn.textContent = suggestion;
        btn.onclick = () => sendQuickMessage(suggestion);
        suggestionsDiv.appendChild(btn);
    });
    
    container.style.display = 'block';
}

// Modal Functions
function showModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Profile Functions
function loadUserProfile() {
    fetch('/api/user/profile')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                userProfile = data.profile;
                updateProfileForm(userProfile);
            }
        })
        .catch(error => console.error('Error loading profile:', error));
}

function updateProfileForm(profile) {
    if (profile.name) document.getElementById('userName').value = profile.name;
    if (profile.age) document.getElementById('userAge').value = profile.age;
    if (profile.income_level) document.getElementById('incomeLevel').value = profile.income_level;
    if (profile.risk_tolerance) document.getElementById('riskTolerance').value = profile.risk_tolerance;
    
    // Update investment goals checkboxes
    if (profile.investment_goals) {
        const checkboxes = document.querySelectorAll('input[name="goals"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = profile.investment_goals.includes(checkbox.value);
        });
    }
}

function updateProfile(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const profile = {
        name: formData.get('name'),
        age: parseInt(formData.get('age')),
        income_level: formData.get('income_level'),
        risk_tolerance: formData.get('risk_tolerance'),
        investment_goals: Array.from(formData.getAll('goals'))
    };
    
    fetch('/api/user/profile', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(profile)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            userProfile = data.profile;
            closeModal('profileModal');
            addMessageToChat('bot', 'Your profile has been updated successfully!');
        }
    })
    .catch(error => console.error('Error updating profile:', error));
}

// Calculator Functions
function showCalculator(type) {
    // Hide all calculators
    document.querySelectorAll('.calculator-content').forEach(calc => {
        calc.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected calculator
    document.getElementById(type + 'Calc').classList.add('active');
    
    // Add active class to selected tab
    event.target.classList.add('active');
}

function calculateCompound(event) {
    event.preventDefault();
    
    const principal = parseFloat(document.getElementById('compPrincipal').value);
    const rate = parseFloat(document.getElementById('compRate').value);
    const time = parseInt(document.getElementById('compTime').value);
    const frequency = parseInt(document.getElementById('compFrequency').value);
    
    fetch('/api/calculator/compound_interest', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            principal: principal,
            rate: rate,
            time: time,
            frequency: frequency
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            showCalculatorResult('compoundResult', data.result);
        }
    })
    .catch(error => console.error('Error:', error));
}

function calculateEMI(event) {
    event.preventDefault();
    
    const principal = parseFloat(document.getElementById('loanPrincipal').value);
    const rate = parseFloat(document.getElementById('loanRate').value);
    const tenure = parseInt(document.getElementById('loanTenure').value);
    
    fetch('/api/calculator/loan_emi', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            principal: principal,
            rate: rate,
            tenure: tenure
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            showCalculatorResult('loanResult', data.result);
        }
    })
    .catch(error => console.error('Error:', error));
}

function calculateRetirement(event) {
    event.preventDefault();
    
    const currentAge = parseInt(document.getElementById('currentAge').value);
    const retirementAge = parseInt(document.getElementById('retirementAge').value);
    const monthlySavings = parseFloat(document.getElementById('monthlySavings').value);
    const expectedReturn = parseFloat(document.getElementById('expectedReturn').value);
    
    fetch('/api/calculator/retirement', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            current_age: currentAge,
            retirement_age: retirementAge,
            monthly_savings: monthlySavings,
            expected_return: expectedReturn
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success') {
            showCalculatorResult('retirementResult', data.result);
        }
    })
    .catch(error => console.error('Error:', error));
}

function showCalculatorResult(resultId, result) {
    const resultDiv = document.getElementById(resultId);
    resultDiv.classList.add('show');
    
    let html = '<h4 style="margin-bottom: 1rem;">Calculation Results</h4>';
    
    for (const [key, value] of Object.entries(result)) {
        const label = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        let formattedValue = value;
        
        // Format currency values
        if (typeof value === 'number' && key !== 'years_to_retirement' && key !== 'effective_rate') {
            formattedValue = '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        
        // Format percentage
        if (key === 'effective_rate') {
            formattedValue = value.toFixed(2) + '%';
        }
        
        html += `
            <div class="result-item">
                <span class="result-label">${label}:</span>
                <span class="result-value">${formattedValue}</span>
            </div>
        `;
    }
    
    resultDiv.innerHTML = html;
}

// Market Data Functions
function loadMarketData() {
    fetch('/api/market/data')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                updateMarketSnapshot(data.data);
            }
        })
        .catch(error => console.error('Error loading market data:', error));
}

function updateMarketSnapshot(marketData) {
    const snapshot = document.getElementById('market-snapshot');
    
    if (marketData.indices) {
        snapshot.innerHTML = '';
        
        for (const [index, data] of Object.entries(marketData.indices)) {
            const item = document.createElement('div');
            item.className = 'market-item';
            
            const change = data.change_percent;
            const changeClass = change >= 0 ? 'positive' : 'negative';
            const changeSymbol = change >= 0 ? '+' : '';
            
            item.innerHTML = `
                <span>${index}</span>
                <span class="${changeClass}">${changeSymbol}${change.toFixed(2)}%</span>
            `;
            
            snapshot.appendChild(item);
        }
    }
}

function showMarketOverview() {
    fetch('/api/market/data')
        .then(response => response.json())
        .then(data => {
            if (data.status === 'success') {
                displayMarketOverview(data.data);
                showModal('marketModal');
            }
        })
        .catch(error => console.error('Error:', error));
}

function displayMarketOverview(marketData) {
    const content = document.getElementById('marketContent');
    
    let html = '<div style="padding: 1rem;">';
    
    // Market Indices
    html += '<h3>Market Indices</h3>';
    html += '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">';
    
    for (const [index, data] of Object.entries(marketData.indices)) {
        const changeClass = data.change >= 0 ? 'positive' : 'negative';
        const changeSymbol = data.change >= 0 ? '+' : '';
        
        html += `
            <div style="padding: 1rem; background: var(--background); border-radius: 0.5rem;">
                <h4>${index}</h4>
                <div style="font-size: 1.5rem; font-weight: bold;">${data.value.toLocaleString()}</div>
                <div class="${changeClass}" style="margin-top: 0.5rem;">
                    ${changeSymbol}${data.change} (${changeSymbol}${data.change_percent.toFixed(2)}%)
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    
    // Trending Stocks
    if (marketData.trending) {
        html += '<h3>Trending Stocks</h3>';
        html += '<table style="width: 100%; border-collapse: collapse;">';
        html += '<thead><tr style="border-bottom: 2px solid var(--border);">';
        html += '<th style="text-align: left; padding: 0.75rem;">Symbol</th>';
        html += '<th style="text-align: left; padding: 0.75rem;">Name</th>';
        html += '<th style="text-align: right; padding: 0.75rem;">Price</th>';
        html += '<th style="text-align: right; padding: 0.75rem;">Change</th>';
        html += '</tr></thead><tbody>';
        
        marketData.trending.forEach(stock => {
            const changeClass = stock.change >= 0 ? 'positive' : 'negative';
            const changeSymbol = stock.change >= 0 ? '+' : '';
            
            html += `
                <tr style="border-bottom: 1px solid var(--border);">
                    <td style="padding: 0.75rem; font-weight: bold;">${stock.symbol}</td>
                    <td style="padding: 0.75rem;">${stock.name}</td>
                    <td style="padding: 0.75rem; text-align: right;">$${stock.price.toFixed(2)}</td>
                    <td style="padding: 0.75rem; text-align: right;" class="${changeClass}">
                        ${changeSymbol}${stock.change.toFixed(2)}
                    </td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
    }
    
    // Market Sentiment
    if (marketData.market_sentiment) {
        html += `
            <div style="margin-top: 2rem; padding: 1rem; background: var(--background); border-radius: 0.5rem;">
                <h4>Market Sentiment</h4>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="text-transform: capitalize; font-weight: bold; color: ${marketData.market_sentiment === 'bullish' ? 'var(--secondary-color)' : 'var(--danger-color)'};">
                        ${marketData.market_sentiment}
                    </span>
                    <span>VIX: ${marketData.vix}</span>
                </div>
            </div>
        `;
    }
    
    html += '</div>';
    
    content.innerHTML = html;
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Error Handling
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
});

// Service Worker Registration (for PWA support)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/static/js/sw.js')
            .then(registration => console.log('ServiceWorker registered'))
            .catch(error => console.log('ServiceWorker registration failed:', error));
    });
}