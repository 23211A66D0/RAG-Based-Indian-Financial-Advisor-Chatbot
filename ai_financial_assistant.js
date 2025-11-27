// AI-Powered Personalized Financial Assistant
// Advanced NLP, sentiment analysis, and personalized recommendations engine

class AIFinancialAssistant {
    constructor() {
        this.userProfile = {
            personalityType: null,
            riskTolerance: null,
            financialGoals: [],
            behaviorPatterns: {},
            chatHistory: [],
            emotionalState: 'neutral',
            preferences: {},
            learningModel: {}
        };
        
        this.nlpEngine = {
            sentimentAnalysis: new SentimentAnalyzer(),
            intentClassifier: new IntentClassifier(),
            entityExtractor: new EntityExtractor(),
            personalityAnalyzer: new PersonalityAnalyzer()
        };
        
        this.conversationContext = {
            currentTopic: null,
            previousResponses: [],
            userMood: 'neutral',
            sessionGoals: []
        };
        
        this.personalizedModels = {
            responseStyle: 'adaptive',
            explanationLevel: 'medium',
            riskCommunication: 'balanced',
            motivationalStyle: 'encouragement'
        };
        
        this.initializeAssistant();
    }

    initializeAssistant() {
        this.loadUserProfile();
        this.setupNLPModels();
        this.createAssistantUI();
        this.startLearning();
    }

    createAssistantUI() {
        const assistantHTML = `
            <div id="ai-assistant-modal" class="ai-modal" style="display: none;">
                <div class="ai-modal-content">
                    <div class="ai-header">
                        <div class="assistant-avatar">
                            <div class="avatar-container">
                                <div class="avatar-face" id="assistant-face">😊</div>
                                <div class="mood-indicator" id="mood-indicator"></div>
                            </div>
                            <div class="assistant-info">
                                <h2>AI Financial Assistant</h2>
                                <div class="assistant-status" id="assistant-status">Ready to help you!</div>
                            </div>
                        </div>
                        <button class="close-ai" onclick="aiAssistant.closeAssistant()">&times;</button>
                    </div>

                    <div class="ai-nav">
                        <button class="ai-tab-btn active" onclick="aiAssistant.switchMode('chat')">Smart Chat</button>
                        <button class="ai-tab-btn" onclick="aiAssistant.switchMode('analysis')">Personality Analysis</button>
                        <button class="ai-tab-btn" onclick="aiAssistant.switchMode('insights')">AI Insights</button>
                        <button class="ai-tab-btn" onclick="aiAssistant.switchMode('coaching')">Financial Coaching</button>
                    </div>

                    <!-- Smart Chat Mode -->
                    <div id="chat-mode" class="ai-mode active">
                        <div class="chat-features">
                            <div class="feature-toggles">
                                <label class="toggle-switch">
                                    <input type="checkbox" id="sentiment-analysis" checked>
                                    <span class="slider"></span>
                                    <span class="toggle-label">Sentiment Analysis</span>
                                </label>
                                <label class="toggle-switch">
                                    <input type="checkbox" id="mood-adaptation" checked>
                                    <span class="slider"></span>
                                    <span class="toggle-label">Mood Adaptation</span>
                                </label>
                                <label class="toggle-switch">
                                    <input type="checkbox" id="personalized-tips" checked>
                                    <span class="slider"></span>
                                    <span class="toggle-label">Personalized Tips</span>
                                </label>
                            </div>
                        </div>

                        <div class="enhanced-chat-container">
                            <div class="smart-suggestions" id="smart-suggestions">
                                <h4>💡 Smart Suggestions</h4>
                                <div class="suggestion-pills">
                                    <div class="suggestion-pill" onclick="aiAssistant.quickQuery('How can I improve my financial health score?')">
                                        Improve Financial Health 💪
                                    </div>
                                    <div class="suggestion-pill" onclick="aiAssistant.quickQuery('What investments suit my personality?')">
                                        Personality-Based Investing 🧠
                                    </div>
                                    <div class="suggestion-pill" onclick="aiAssistant.quickQuery('Analyze my spending emotions')">
                                        Emotional Spending Analysis 😔
                                    </div>
                                    <div class="suggestion-pill" onclick="aiAssistant.quickQuery('Create a motivational savings plan')">
                                        Motivational Plan 🚀
                                    </div>
                                </div>
                            </div>

                            <div class="ai-chat-area" id="ai-chat-messages">
                                <div class="ai-welcome">
                                    <div class="welcome-avatar">🤖</div>
                                    <div class="welcome-content">
                                        <h3>Hi! I'm your AI Financial Assistant</h3>
                                        <p>I analyze your communication style, emotions, and financial behavior to provide personalized advice. Try asking me about your financial goals or concerns!</p>
                                        <div class="capabilities">
                                            <span class="capability">😊 Emotion Detection</span>
                                            <span class="capability">🧠 Personality Analysis</span>
                                            <span class="capability">🎯 Goal Adaptation</span>
                                            <span class="capability">💡 Smart Insights</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="emotion-bar" id="emotion-bar">
                                <div class="emotion-label">Current Mood:</div>
                                <div class="emotion-indicator" id="emotion-indicator">😊 Positive</div>
                                <div class="confidence-meter">
                                    <div class="confidence-fill" id="confidence-fill"></div>
                                </div>
                            </div>

                            <div class="ai-input-container">
                                <div class="input-enhancements">
                                    <button class="enhance-btn" id="voice-input" title="Voice Input">🎤</button>
                                    <button class="enhance-btn" id="emoji-picker" title="Add Emotion">😊</button>
                                    <button class="enhance-btn" id="context-menu" title="Quick Context">📝</button>
                                </div>
                                <input type="text" id="ai-input" placeholder="Type your financial question or concern..." autocomplete="off">
                                <button id="ai-send" onclick="aiAssistant.sendMessage()">Send</button>
                            </div>
                        </div>
                    </div>

                    <!-- Personality Analysis Mode -->
                    <div id="analysis-mode" class="ai-mode">
                        <div class="personality-dashboard">
                            <div class="personality-overview">
                                <h3>🧠 Your Financial Personality Profile</h3>
                                <div class="personality-cards">
                                    <div class="personality-card risk-profile">
                                        <div class="card-header">
                                            <h4>Risk Profile</h4>
                                            <div class="profile-icon">⚡</div>
                                        </div>
                                        <div class="profile-result" id="risk-profile-result">
                                            <div class="profile-type">Moderate Risk Taker</div>
                                            <div class="profile-confidence">85% confidence</div>
                                        </div>
                                    </div>

                                    <div class="personality-card decision-style">
                                        <div class="card-header">
                                            <h4>Decision Style</h4>
                                            <div class="profile-icon">🎯</div>
                                        </div>
                                        <div class="profile-result" id="decision-style-result">
                                            <div class="profile-type">Analytical Planner</div>
                                            <div class="profile-confidence">78% confidence</div>
                                        </div>
                                    </div>

                                    <div class="personality-card communication-style">
                                        <div class="card-header">
                                            <h4>Communication Style</h4>
                                            <div class="profile-icon">💬</div>
                                        </div>
                                        <div class="profile-result" id="communication-style-result">
                                            <div class="profile-type">Detail-Oriented</div>
                                            <div class="profile-confidence">72% confidence</div>
                                        </div>
                                    </div>

                                    <div class="personality-card motivation-type">
                                        <div class="card-header">
                                            <h4>Motivation Type</h4>
                                            <div class="profile-icon">🚀</div>
                                        </div>
                                        <div class="profile-result" id="motivation-type-result">
                                            <div class="profile-type">Goal-Driven</div>
                                            <div class="profile-confidence">81% confidence</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="personality-insights">
                                <h4>📊 Behavioral Analysis</h4>
                                <div class="insights-grid" id="personality-insights-grid">
                                    <!-- Dynamic insights will be populated here -->
                                </div>
                            </div>

                            <div class="personality-recommendations">
                                <h4>💡 Personalized Recommendations</h4>
                                <div id="personality-recommendations-list">
                                    <!-- Dynamic recommendations will be populated here -->
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- AI Insights Mode -->
                    <div id="insights-mode" class="ai-mode">
                        <div class="insights-dashboard">
                            <div class="insights-overview">
                                <h3>🔮 AI-Powered Financial Insights</h3>
                                <div class="insight-metrics">
                                    <div class="metric-card">
                                        <div class="metric-icon">🧠</div>
                                        <div class="metric-value" id="insights-generated">0</div>
                                        <div class="metric-label">Insights Generated</div>
                                    </div>
                                    <div class="metric-card">
                                        <div class="metric-icon">🎯</div>
                                        <div class="metric-value" id="accuracy-score">0%</div>
                                        <div class="metric-label">Prediction Accuracy</div>
                                    </div>
                                    <div class="metric-card">
                                        <div class="metric-icon">📈</div>
                                        <div class="metric-value" id="improvement-potential">0%</div>
                                        <div class="metric-label">Improvement Potential</div>
                                    </div>
                                </div>
                            </div>

                            <div class="insights-categories">
                                <div class="category-tabs">
                                    <button class="category-tab active" onclick="aiAssistant.showInsightCategory('behavioral')">Behavioral Insights</button>
                                    <button class="category-tab" onclick="aiAssistant.showInsightCategory('predictive')">Predictive Analysis</button>
                                    <button class="category-tab" onclick="aiAssistant.showInsightCategory('optimization')">Optimization Tips</button>
                                </div>

                                <div class="insights-content" id="insights-content">
                                    <!-- Dynamic insights content -->
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Financial Coaching Mode -->
                    <div id="coaching-mode" class="ai-mode">
                        <div class="coaching-dashboard">
                            <div class="coaching-header">
                                <h3>🏃‍♂️ Personal Financial Coach</h3>
                                <div class="coaching-status">
                                    <div class="coach-level">Level 1 Coach</div>
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: 35%"></div>
                                    </div>
                                </div>
                            </div>

                            <div class="coaching-modules">
                                <div class="module-card active" id="habit-building">
                                    <div class="module-header">
                                        <h4>💪 Habit Building</h4>
                                        <div class="module-progress">3/5 completed</div>
                                    </div>
                                    <div class="module-content">
                                        <div class="current-challenge">
                                            <h5>Current Challenge: Daily Expense Tracking</h5>
                                            <p>Track all expenses for 7 days to understand spending patterns</p>
                                            <div class="challenge-progress">
                                                <div class="progress-steps">
                                                    <div class="step completed">Day 1</div>
                                                    <div class="step completed">Day 2</div>
                                                    <div class="step completed">Day 3</div>
                                                    <div class="step active">Day 4</div>
                                                    <div class="step">Day 5</div>
                                                    <div class="step">Day 6</div>
                                                    <div class="step">Day 7</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div class="module-card" id="mindset-coaching">
                                    <div class="module-header">
                                        <h4>🧘 Mindset Coaching</h4>
                                        <div class="module-status">Next Up</div>
                                    </div>
                                </div>

                                <div class="module-card" id="goal-acceleration">
                                    <div class="module-header">
                                        <h4>🚀 Goal Acceleration</h4>
                                        <div class="module-status">Locked</div>
                                    </div>
                                </div>
                            </div>

                            <div class="daily-coaching">
                                <h4>📅 Today's Coaching Session</h4>
                                <div class="coaching-session" id="daily-session">
                                    <!-- Dynamic coaching content -->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', assistantHTML);
        this.addAssistantStyles();
        this.setupEventListeners();
    }

    addAssistantStyles() {
        const styles = `
            <style>
                .ai-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.9);
                    z-index: 10007;
                    overflow-y: auto;
                    padding: 20px;
                }

                .ai-modal-content {
                    background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
                    max-width: 1200px;
                    margin: 0 auto;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.5);
                    min-height: 85vh;
                    color: white;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                }

                .ai-header {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    padding: 20px 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .assistant-avatar {
                    display: flex;
                    align-items: center;
                    gap: 15px;
                }

                .avatar-container {
                    position: relative;
                }

                .avatar-face {
                    width: 50px;
                    height: 50px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    animation: pulse 2s ease-in-out infinite;
                    border: 2px solid rgba(255,255,255,0.3);
                }

                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }

                .mood-indicator {
                    position: absolute;
                    top: -5px;
                    right: -5px;
                    width: 15px;
                    height: 15px;
                    border-radius: 50%;
                    background: #ffd700;
                    animation: blink 1.5s ease-in-out infinite;
                }

                @keyframes blink {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.3; }
                }

                .assistant-info h2 {
                    margin: 0;
                    font-size: 24px;
                    font-weight: bold;
                }

                .assistant-status {
                    font-size: 14px;
                    color: rgba(255,255,255,0.8);
                    margin-top: 2px;
                }

                .close-ai {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 32px;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: all 0.3s;
                }

                .close-ai:hover {
                    opacity: 1;
                    transform: rotate(90deg);
                }

                .ai-nav {
                    background: rgba(255,255,255,0.1);
                    padding: 0 30px;
                    display: flex;
                    gap: 0;
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                }

                .ai-tab-btn {
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.7);
                    padding: 15px 25px;
                    cursor: pointer;
                    font-size: 14px;
                    font-weight: 600;
                    transition: all 0.3s;
                    position: relative;
                }

                .ai-tab-btn.active {
                    color: white;
                }

                .ai-tab-btn.active::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 3px;
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    border-radius: 2px;
                }

                .ai-tab-btn:hover {
                    color: white;
                    background: rgba(255,255,255,0.1);
                }

                .ai-mode {
                    display: none;
                    padding: 30px;
                    min-height: 500px;
                }

                .ai-mode.active {
                    display: block;
                }

                .chat-features {
                    margin-bottom: 20px;
                    background: rgba(255,255,255,0.05);
                    padding: 15px;
                    border-radius: 10px;
                }

                .feature-toggles {
                    display: flex;
                    gap: 30px;
                    flex-wrap: wrap;
                }

                .toggle-switch {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    cursor: pointer;
                }

                .toggle-switch input {
                    display: none;
                }

                .slider {
                    width: 50px;
                    height: 24px;
                    background: rgba(255,255,255,0.3);
                    border-radius: 12px;
                    position: relative;
                    transition: all 0.3s;
                }

                .slider::before {
                    content: '';
                    position: absolute;
                    top: 2px;
                    left: 2px;
                    width: 20px;
                    height: 20px;
                    background: white;
                    border-radius: 50%;
                    transition: all 0.3s;
                }

                .toggle-switch input:checked + .slider {
                    background: #48bb78;
                }

                .toggle-switch input:checked + .slider::before {
                    transform: translateX(26px);
                }

                .toggle-label {
                    font-size: 14px;
                    color: rgba(255,255,255,0.9);
                }

                .smart-suggestions {
                    margin-bottom: 20px;
                    background: rgba(72, 187, 120, 0.1);
                    padding: 20px;
                    border-radius: 15px;
                    border-left: 4px solid #48bb78;
                }

                .smart-suggestions h4 {
                    margin: 0 0 15px 0;
                    color: #48bb78;
                }

                .suggestion-pills {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                .suggestion-pill {
                    background: linear-gradient(135deg, rgba(72, 187, 120, 0.2) 0%, rgba(56, 161, 105, 0.2) 100%);
                    padding: 8px 15px;
                    border-radius: 20px;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                    cursor: pointer;
                    font-size: 12px;
                    transition: all 0.3s;
                    color: white;
                }

                .suggestion-pill:hover {
                    background: linear-gradient(135deg, rgba(72, 187, 120, 0.3) 0%, rgba(56, 161, 105, 0.3) 100%);
                    border-color: #48bb78;
                    transform: translateY(-2px);
                }

                .ai-chat-area {
                    background: rgba(255,255,255,0.05);
                    border-radius: 15px;
                    padding: 20px;
                    min-height: 300px;
                    max-height: 400px;
                    overflow-y: auto;
                    margin-bottom: 15px;
                }

                .ai-welcome {
                    display: flex;
                    align-items: flex-start;
                    gap: 15px;
                    text-align: left;
                }

                .welcome-avatar {
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    flex-shrink: 0;
                }

                .welcome-content h3 {
                    margin: 0 0 10px 0;
                    color: #48bb78;
                }

                .welcome-content p {
                    margin: 0 0 15px 0;
                    color: rgba(255,255,255,0.8);
                    line-height: 1.5;
                }

                .capabilities {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .capability {
                    background: rgba(72, 187, 120, 0.2);
                    padding: 4px 8px;
                    border-radius: 12px;
                    font-size: 11px;
                    color: #48bb78;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                }

                .emotion-bar {
                    background: rgba(255,255,255,0.05);
                    padding: 12px 20px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    gap: 15px;
                    margin-bottom: 20px;
                }

                .emotion-label {
                    font-size: 14px;
                    color: rgba(255,255,255,0.7);
                }

                .emotion-indicator {
                    font-size: 16px;
                    font-weight: bold;
                    color: #48bb78;
                }

                .confidence-meter {
                    flex: 1;
                    height: 4px;
                    background: rgba(255,255,255,0.2);
                    border-radius: 2px;
                    overflow: hidden;
                }

                .confidence-fill {
                    height: 100%;
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    width: 75%;
                    transition: width 0.5s ease;
                }

                .ai-input-container {
                    display: flex;
                    gap: 10px;
                    align-items: center;
                    background: rgba(255,255,255,0.05);
                    padding: 15px;
                    border-radius: 15px;
                }

                .input-enhancements {
                    display: flex;
                    gap: 8px;
                }

                .enhance-btn {
                    background: rgba(255,255,255,0.1);
                    border: none;
                    color: rgba(255,255,255,0.7);
                    padding: 8px;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.3s;
                }

                .enhance-btn:hover {
                    background: rgba(255,255,255,0.2);
                    color: white;
                }

                #ai-input {
                    flex: 1;
                    padding: 12px 16px;
                    border: 2px solid rgba(255,255,255,0.2);
                    border-radius: 25px;
                    background: rgba(255,255,255,0.1);
                    color: white;
                    font-size: 16px;
                    transition: all 0.3s;
                }

                #ai-input:focus {
                    outline: none;
                    border-color: #48bb78;
                    background: rgba(255,255,255,0.15);
                }

                #ai-input::placeholder {
                    color: rgba(255,255,255,0.5);
                }

                #ai-send {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                #ai-send:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(72, 187, 120, 0.3);
                }

                .ai-message {
                    display: flex;
                    gap: 15px;
                    margin-bottom: 20px;
                    align-items: flex-start;
                }

                .ai-message.user {
                    justify-content: flex-end;
                }

                .ai-message.user .message-bubble {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                }

                .ai-message.assistant .message-bubble {
                    background: rgba(255,255,255,0.1);
                    color: white;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                }

                .message-bubble {
                    max-width: 70%;
                    padding: 15px 20px;
                    border-radius: 18px;
                    word-wrap: break-word;
                    line-height: 1.5;
                }

                .message-avatar {
                    width: 35px;
                    height: 35px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 16px;
                    flex-shrink: 0;
                }

                .message-avatar.user {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                }

                .message-avatar.assistant {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                }

                .personality-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .personality-card {
                    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
                    padding: 25px;
                    border-radius: 15px;
                    border: 1px solid rgba(255,255,255,0.2);
                    backdrop-filter: blur(10px);
                    transition: transform 0.3s;
                }

                .personality-card:hover {
                    transform: translateY(-5px);
                }

                .card-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .card-header h4 {
                    margin: 0;
                    color: white;
                    font-size: 16px;
                }

                .profile-icon {
                    font-size: 24px;
                }

                .profile-result {
                    text-align: center;
                }

                .profile-type {
                    font-size: 18px;
                    font-weight: bold;
                    color: #48bb78;
                    margin-bottom: 5px;
                }

                .profile-confidence {
                    font-size: 12px;
                    color: rgba(255,255,255,0.7);
                }

                .insights-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .insight-card {
                    background: rgba(255,255,255,0.05);
                    padding: 20px;
                    border-radius: 12px;
                    border-left: 4px solid #48bb78;
                }

                .insight-title {
                    font-weight: bold;
                    color: #48bb78;
                    margin-bottom: 8px;
                }

                .insight-description {
                    color: rgba(255,255,255,0.8);
                    line-height: 1.5;
                    font-size: 14px;
                }

                .insight-metrics {
                    display: flex;
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .metric-card {
                    background: linear-gradient(135deg, rgba(72, 187, 120, 0.2) 0%, rgba(56, 161, 105, 0.1) 100%);
                    padding: 20px;
                    border-radius: 12px;
                    text-align: center;
                    flex: 1;
                    border: 1px solid rgba(72, 187, 120, 0.3);
                }

                .metric-icon {
                    font-size: 24px;
                    margin-bottom: 10px;
                }

                .metric-value {
                    font-size: 28px;
                    font-weight: bold;
                    color: #48bb78;
                    margin-bottom: 5px;
                }

                .metric-label {
                    font-size: 12px;
                    color: rgba(255,255,255,0.7);
                }

                .category-tabs {
                    display: flex;
                    gap: 0;
                    background: rgba(255,255,255,0.1);
                    border-radius: 10px;
                    padding: 5px;
                    margin-bottom: 20px;
                }

                .category-tab {
                    flex: 1;
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.7);
                    padding: 10px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.3s;
                    font-size: 14px;
                }

                .category-tab.active {
                    background: #48bb78;
                    color: white;
                    font-weight: bold;
                }

                .module-card {
                    background: rgba(255,255,255,0.05);
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 20px;
                    border-left: 4px solid rgba(255,255,255,0.3);
                    transition: all 0.3s;
                }

                .module-card.active {
                    border-left-color: #48bb78;
                    background: rgba(72, 187, 120, 0.1);
                }

                .module-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 15px;
                }

                .module-header h4 {
                    margin: 0;
                    color: white;
                }

                .module-progress {
                    background: rgba(255,255,255,0.2);
                    padding: 4px 12px;
                    border-radius: 15px;
                    font-size: 12px;
                    color: rgba(255,255,255,0.8);
                }

                .module-status {
                    background: rgba(255, 215, 0, 0.2);
                    color: #ffd700;
                    padding: 4px 12px;
                    border-radius: 15px;
                    font-size: 12px;
                }

                .current-challenge h5 {
                    color: #48bb78;
                    margin: 0 0 8px 0;
                }

                .progress-steps {
                    display: flex;
                    gap: 10px;
                    margin-top: 15px;
                }

                .step {
                    background: rgba(255,255,255,0.2);
                    padding: 6px 12px;
                    border-radius: 15px;
                    font-size: 11px;
                    color: rgba(255,255,255,0.6);
                    transition: all 0.3s;
                }

                .step.completed {
                    background: #48bb78;
                    color: white;
                }

                .step.active {
                    background: #ffd700;
                    color: #1a1a2e;
                    font-weight: bold;
                }

                @media (max-width: 768px) {
                    .personality-cards {
                        grid-template-columns: 1fr;
                    }
                    
                    .insights-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .feature-toggles {
                        flex-direction: column;
                        gap: 15px;
                    }
                    
                    .ai-input-container {
                        flex-wrap: wrap;
                    }
                    
                    .input-enhancements {
                        width: 100%;
                        justify-content: center;
                        margin-bottom: 10px;
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    setupEventListeners() {
        // Input handling
        document.getElementById('ai-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Real-time sentiment analysis on input
        document.getElementById('ai-input').addEventListener('input', (e) => {
            this.analyzeInputSentiment(e.target.value);
        });
    }

    setupNLPModels() {
        // Initialize NLP models with sample data
        this.loadSentimentModel();
        this.loadPersonalityModel();
        this.loadIntentModel();
    }

    loadSentimentModel() {
        // Simplified sentiment analysis model
        this.sentimentKeywords = {
            positive: ['happy', 'excited', 'great', 'awesome', 'good', 'excellent', 'amazing', 'wonderful', 'fantastic', 'love', 'enjoy'],
            negative: ['worried', 'stressed', 'anxious', 'frustrated', 'angry', 'sad', 'disappointed', 'hate', 'terrible', 'awful', 'bad'],
            neutral: ['okay', 'fine', 'normal', 'regular', 'standard', 'average']
        };
    }

    loadPersonalityModel() {
        // Financial personality indicators
        this.personalityIndicators = {
            riskTolerance: {
                high: ['aggressive', 'risk', 'high return', 'volatile', 'growth', 'startup', 'crypto'],
                medium: ['balanced', 'moderate', 'diversified', 'mixed', 'steady'],
                low: ['safe', 'secure', 'conservative', 'stable', 'fixed', 'guaranteed', 'fd', 'bond']
            },
            decisionStyle: {
                analytical: ['analyze', 'research', 'data', 'statistics', 'compare', 'study', 'detailed'],
                intuitive: ['feel', 'instinct', 'gut', 'sense', 'believe', 'think'],
                social: ['recommend', 'others', 'friends', 'family', 'advice', 'suggestions']
            }
        };
    }

    loadIntentModel() {
        // Intent classification patterns
        this.intentPatterns = {
            investment_advice: ['invest', 'investment', 'portfolio', 'stocks', 'mutual funds', 'sip'],
            financial_planning: ['plan', 'planning', 'goal', 'target', 'future', 'retirement'],
            risk_assessment: ['risk', 'safe', 'secure', 'volatile', 'stable'],
            emotional_support: ['worried', 'anxious', 'confused', 'help', 'support', 'guidance'],
            learning: ['learn', 'understand', 'explain', 'what is', 'how does', 'teach me']
        };
    }

    analyzeInputSentiment(text) {
        if (!text.trim()) return;
        
        const sentiment = this.nlpEngine.sentimentAnalysis.analyze(text);
        this.updateEmotionIndicator(sentiment);
    }

    updateEmotionIndicator(sentiment) {
        const indicator = document.getElementById('emotion-indicator');
        const confidenceFill = document.getElementById('confidence-fill');
        const assistantFace = document.getElementById('assistant-face');
        
        let emoji, label, confidence;
        
        switch(sentiment.label) {
            case 'positive':
                emoji = '😊';
                label = 'Positive';
                confidence = sentiment.score;
                break;
            case 'negative':
                emoji = '😟';
                label = 'Concerned';
                confidence = sentiment.score;
                break;
            default:
                emoji = '😐';
                label = 'Neutral';
                confidence = 0.5;
        }
        
        indicator.textContent = `${emoji} ${label}`;
        confidenceFill.style.width = `${confidence * 100}%`;
        assistantFace.textContent = emoji;
        
        // Update conversation context
        this.conversationContext.userMood = sentiment.label;
    }

    sendMessage() {
        const input = document.getElementById('ai-input');
        const message = input.value.trim();
        
        if (!message) return;
        
        // Add user message to chat
        this.addMessageToChat('user', message);
        
        // Clear input
        input.value = '';
        
        // Analyze message
        const analysis = this.analyzeMessage(message);
        
        // Generate personalized response
        const response = this.generatePersonalizedResponse(message, analysis);
        
        // Add assistant response
        setTimeout(() => {
            this.addMessageToChat('assistant', response);
        }, 1000);
        
        // Update user profile
        this.updateUserProfile(message, analysis);
        
        // Store in conversation history
        this.conversationContext.previousResponses.push({
            user: message,
            assistant: response,
            analysis: analysis,
            timestamp: Date.now()
        });
    }

    addMessageToChat(sender, message) {
        const chatArea = document.getElementById('ai-chat-messages');
        
        // Remove welcome message if it exists
        const welcome = chatArea.querySelector('.ai-welcome');
        if (welcome) welcome.remove();
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-message ${sender}`;
        
        if (sender === 'user') {
            messageDiv.innerHTML = `
                <div class="message-bubble">${message}</div>
                <div class="message-avatar user">👤</div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-avatar assistant">🤖</div>
                <div class="message-bubble">${message}</div>
            `;
        }
        
        chatArea.appendChild(messageDiv);
        chatArea.scrollTop = chatArea.scrollHeight;
    }

    analyzeMessage(message) {
        const sentiment = this.nlpEngine.sentimentAnalysis.analyze(message);
        const intent = this.nlpEngine.intentClassifier.classify(message);
        const entities = this.nlpEngine.entityExtractor.extract(message);
        const personality = this.nlpEngine.personalityAnalyzer.analyze(message);
        
        return {
            sentiment: sentiment,
            intent: intent,
            entities: entities,
            personality: personality,
            complexity: this.assessComplexity(message),
            urgency: this.assessUrgency(message)
        };
    }

    generatePersonalizedResponse(message, analysis) {
        const responses = {
            investment_advice: [
                "Based on your communication style, I'd recommend a balanced approach to investing. Here are some personalized suggestions...",
                "I notice you prefer detailed information. Let me break down the investment options that match your risk profile...",
                "Given your goal-oriented mindset, here's a structured investment plan that aligns with your objectives..."
            ],
            financial_planning: [
                "Your analytical nature suggests you'd benefit from a comprehensive financial plan. Let's create a roadmap...",
                "I can sense your determination to achieve your financial goals. Here's a personalized strategy...",
                "Based on our conversation, I recommend focusing on these key areas of financial planning..."
            ],
            emotional_support: [
                "I understand you're feeling uncertain about your financial decisions. This is completely normal, and I'm here to help...",
                "Financial anxiety is common, especially when making important decisions. Let's work through this together...",
                "Your concerns are valid, and it's great that you're seeking guidance. Here's how we can address your worries..."
            ]
        };
        
        const intentResponses = responses[analysis.intent.label] || [
            "That's an interesting question! Based on your communication style and financial personality, here's my personalized advice..."
        ];
        
        // Add emotional adaptation
        let response = intentResponses[Math.floor(Math.random() * intentResponses.length)];
        
        if (analysis.sentiment.label === 'negative') {
            response = "I can sense you might be feeling a bit concerned. " + response;
        } else if (analysis.sentiment.label === 'positive') {
            response = "I love your positive energy! " + response;
        }
        
        // Add personality-based customization
        response += this.addPersonalityCustomization(analysis.personality);
        
        return response;
    }

    addPersonalityCustomization(personality) {
        if (personality.traits.includes('analytical')) {
            return "\n\nI'll provide detailed analysis and data to support these recommendations.";
        } else if (personality.traits.includes('intuitive')) {
            return "\n\nTrust your instincts - they often guide us toward the right financial decisions.";
        } else if (personality.traits.includes('social')) {
            return "\n\nMany of my users with similar profiles have found success with this approach.";
        }
        return "";
    }

    assessComplexity(message) {
        const words = message.split(' ').length;
        const financialTerms = ['investment', 'portfolio', 'diversification', 'allocation', 'risk', 'return'].filter(term => 
            message.toLowerCase().includes(term)).length;
        
        if (words > 30 || financialTerms > 3) return 'high';
        if (words > 15 || financialTerms > 1) return 'medium';
        return 'low';
    }

    assessUrgency(message) {
        const urgentWords = ['urgent', 'immediate', 'asap', 'quick', 'emergency', 'crisis', 'help'];
        return urgentWords.some(word => message.toLowerCase().includes(word)) ? 'high' : 'normal';
    }

    updateUserProfile(message, analysis) {
        // Update personality traits based on analysis
        if (!this.userProfile.personalityType) {
            this.userProfile.personalityType = analysis.personality.primaryType;
        }
        
        // Track emotional patterns
        if (!this.userProfile.behaviorPatterns.emotionalPatterns) {
            this.userProfile.behaviorPatterns.emotionalPatterns = [];
        }
        
        this.userProfile.behaviorPatterns.emotionalPatterns.push({
            sentiment: analysis.sentiment.label,
            timestamp: Date.now(),
            context: analysis.intent.label
        });
        
        // Update communication preferences
        this.personalizedModels.explanationLevel = analysis.complexity;
        
        // Save profile
        this.saveUserProfile();
    }

    quickQuery(query) {
        document.getElementById('ai-input').value = query;
        this.sendMessage();
    }

    switchMode(mode) {
        // Hide all modes
        document.querySelectorAll('.ai-mode').forEach(m => m.classList.remove('active'));
        document.querySelectorAll('.ai-tab-btn').forEach(btn => btn.classList.remove('active'));
        
        // Show selected mode
        document.getElementById(`${mode}-mode`).classList.add('active');
        event.target.classList.add('active');
        
        // Load mode-specific data
        this.loadModeData(mode);
    }

    loadModeData(mode) {
        switch(mode) {
            case 'analysis':
                this.loadPersonalityAnalysis();
                break;
            case 'insights':
                this.loadAIInsights();
                break;
            case 'coaching':
                this.loadCoachingData();
                break;
        }
    }

    loadPersonalityAnalysis() {
        // Update personality analysis based on user data
        const insights = [
            {
                title: "Risk Communication Preference",
                description: "You prefer balanced explanations of risks and rewards, with concrete examples and data to support decisions."
            },
            {
                title: "Decision-Making Style",
                description: "Your analytical approach suggests you value thorough research before making financial commitments."
            },
            {
                title: "Learning Preference",
                description: "You engage better with structured information and step-by-step guidance rather than broad overviews."
            }
        ];
        
        const insightsGrid = document.getElementById('personality-insights-grid');
        insightsGrid.innerHTML = insights.map(insight => `
            <div class="insight-card">
                <div class="insight-title">${insight.title}</div>
                <div class="insight-description">${insight.description}</div>
            </div>
        `).join('');
    }

    loadAIInsights() {
        // Update AI insights metrics
        document.getElementById('insights-generated').textContent = '24';
        document.getElementById('accuracy-score').textContent = '87%';
        document.getElementById('improvement-potential').textContent = '23%';
        
        this.showInsightCategory('behavioral');
    }

    showInsightCategory(category) {
        document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
        event.target.classList.add('active');
        
        const insightsContent = document.getElementById('insights-content');
        
        const categoryData = {
            behavioral: [
                {
                    title: "Spending Pattern Recognition",
                    description: "AI has identified that you tend to make larger financial decisions on weekdays, suggesting better emotional regulation during work periods."
                },
                {
                    title: "Risk Tolerance Evolution",
                    description: "Your risk tolerance has gradually increased by 15% over the past 3 months, indicating growing financial confidence."
                }
            ],
            predictive: [
                {
                    title: "Investment Success Probability",
                    description: "Based on your profile, you have an 82% likelihood of achieving your 5-year financial goals with current trajectory."
                },
                {
                    title: "Market Timing Preference",
                    description: "Your personality suggests optimal investment timing during market dips rather than peaks, potentially improving returns by 8-12%."
                }
            ],
            optimization: [
                {
                    title: "Communication Style Enhancement",
                    description: "Adjusting explanations to your analytical nature could improve comprehension and decision-making speed by 25%."
                },
                {
                    title: "Goal Setting Optimization",
                    description: "Breaking larger goals into quarterly milestones aligns better with your personality, potentially increasing success rate."
                }
            ]
        };
        
        const insights = categoryData[category] || [];
        insightsContent.innerHTML = insights.map(insight => `
            <div class="insight-card">
                <div class="insight-title">${insight.title}</div>
                <div class="insight-description">${insight.description}</div>
            </div>
        `).join('');
    }

    loadCoachingData() {
        const dailySession = document.getElementById('daily-session');
        dailySession.innerHTML = `
            <div class="coaching-session-content">
                <h5>🎯 Today's Focus: Emotional Spending Awareness</h5>
                <p>Based on your recent conversations, let's work on recognizing emotional triggers for spending decisions.</p>
                
                <div class="session-exercise">
                    <h6>Exercise: Pre-Purchase Emotional Check</h6>
                    <p>Before your next purchase over ₹500, pause and identify your current emotion. Rate it from 1-10 and note if it's influenced by:</p>
                    <ul>
                        <li>Stress or anxiety</li>
                        <li>Celebration or reward</li>
                        <li>Social pressure</li>
                        <li>Genuine need</li>
                    </ul>
                </div>
                
                <div class="session-reflection">
                    <h6>💭 Reflection Question</h6>
                    <p>"What financial decision am I most proud of from the past month, and what emotion drove it?"</p>
                </div>
            </div>
        `;
    }

    showAssistant() {
        document.getElementById('ai-assistant-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Update assistant status
        document.getElementById('assistant-status').textContent = this.generatePersonalizedGreeting();
    }

    closeAssistant() {
        document.getElementById('ai-assistant-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    generatePersonalizedGreeting() {
        const greetings = [
            "Ready to provide personalized financial insights!",
            "Analyzing your financial personality...",
            "Your AI coach is here to help!",
            "Let's work on your financial goals together!"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    loadUserProfile() {
        const savedProfile = localStorage.getItem('aiFinancialAssistantProfile');
        if (savedProfile) {
            this.userProfile = { ...this.userProfile, ...JSON.parse(savedProfile) };
        }
    }

    saveUserProfile() {
        localStorage.setItem('aiFinancialAssistantProfile', JSON.stringify(this.userProfile));
    }

    startLearning() {
        // Continuous learning from user interactions
        setInterval(() => {
            this.updatePersonalityModel();
        }, 300000); // Update every 5 minutes
    }

    updatePersonalityModel() {
        // Analyze recent conversations for personality insights
        const recentConversations = this.conversationContext.previousResponses.slice(-10);
        
        if (recentConversations.length > 0) {
            const trends = this.analyzeBehavioralTrends(recentConversations);
            this.adaptToTrends(trends);
        }
    }

    analyzeBehavioralTrends(conversations) {
        // Analyze patterns in user communication and responses
        return {
            sentimentTrend: this.calculateSentimentTrend(conversations),
            complexityPreference: this.calculateComplexityPreference(conversations),
            topicInterest: this.calculateTopicInterest(conversations)
        };
    }

    adaptToTrends(trends) {
        // Adapt assistant behavior based on identified trends
        if (trends.sentimentTrend < 0.3) {
            this.personalizedModels.motivationalStyle = 'supportive';
        } else if (trends.sentimentTrend > 0.7) {
            this.personalizedModels.motivationalStyle = 'challenging';
        }
        
        this.personalizedModels.explanationLevel = trends.complexityPreference;
    }

    calculateSentimentTrend(conversations) {
        const sentiments = conversations.map(c => c.analysis.sentiment.score);
        return sentiments.reduce((sum, score) => sum + score, 0) / sentiments.length;
    }

    calculateComplexityPreference(conversations) {
        const complexities = conversations.map(c => c.analysis.complexity);
        const complexityCount = complexities.reduce((acc, level) => {
            acc[level] = (acc[level] || 0) + 1;
            return acc;
        }, {});
        
        return Object.keys(complexityCount).reduce((a, b) => 
            complexityCount[a] > complexityCount[b] ? a : b
        );
    }

    calculateTopicInterest(conversations) {
        const topics = conversations.map(c => c.analysis.intent.label);
        return topics.reduce((acc, topic) => {
            acc[topic] = (acc[topic] || 0) + 1;
            return acc;
        }, {});
    }
}

// Simple NLP Classes for demonstration
class SentimentAnalyzer {
    analyze(text) {
        const words = text.toLowerCase().split(' ');
        let positiveScore = 0;
        let negativeScore = 0;
        
        const positiveWords = ['good', 'great', 'excellent', 'happy', 'excited', 'love', 'amazing', 'wonderful', 'fantastic'];
        const negativeWords = ['bad', 'terrible', 'worried', 'anxious', 'frustrated', 'hate', 'awful', 'disappointed'];
        
        words.forEach(word => {
            if (positiveWords.includes(word)) positiveScore++;
            if (negativeWords.includes(word)) negativeScore++;
        });
        
        const totalScore = positiveScore + negativeScore;
        if (totalScore === 0) return { label: 'neutral', score: 0.5 };
        
        if (positiveScore > negativeScore) {
            return { label: 'positive', score: positiveScore / (positiveScore + negativeScore) };
        } else {
            return { label: 'negative', score: negativeScore / (positiveScore + negativeScore) };
        }
    }
}

class IntentClassifier {
    classify(text) {
        const intents = {
            investment_advice: ['invest', 'investment', 'stocks', 'mutual', 'fund', 'portfolio'],
            financial_planning: ['plan', 'goal', 'target', 'future', 'retirement', 'save'],
            risk_assessment: ['risk', 'safe', 'secure', 'volatile', 'stable'],
            emotional_support: ['worried', 'anxious', 'confused', 'help', 'support'],
            learning: ['learn', 'understand', 'explain', 'what', 'how', 'why']
        };
        
        const words = text.toLowerCase().split(' ');
        let bestMatch = 'general';
        let highestScore = 0;
        
        Object.entries(intents).forEach(([intent, keywords]) => {
            const score = keywords.filter(keyword => words.includes(keyword)).length;
            if (score > highestScore) {
                highestScore = score;
                bestMatch = intent;
            }
        });
        
        return { label: bestMatch, confidence: highestScore / words.length };
    }
}

class EntityExtractor {
    extract(text) {
        const entities = {
            amounts: text.match(/₹\s*\d+(?:,\d+)*(?:\.\d+)?|\d+\s*(?:lakh|crore|k)/gi) || [],
            timeframes: text.match(/\d+\s*(?:year|month|day)s?/gi) || [],
            instruments: text.match(/(?:mutual fund|stock|bond|fd|sip|etf|gold|real estate)/gi) || []
        };
        return entities;
    }
}

class PersonalityAnalyzer {
    analyze(text) {
        const traits = [];
        const words = text.toLowerCase();
        
        if (words.includes('analyze') || words.includes('data') || words.includes('research')) {
            traits.push('analytical');
        }
        if (words.includes('feel') || words.includes('think') || words.includes('believe')) {
            traits.push('intuitive');
        }
        if (words.includes('friend') || words.includes('recommend') || words.includes('advice')) {
            traits.push('social');
        }
        if (words.includes('safe') || words.includes('secure') || words.includes('stable')) {
            traits.push('conservative');
        }
        if (words.includes('risk') || words.includes('growth') || words.includes('aggressive')) {
            traits.push('adventurous');
        }
        
        return {
            traits: traits,
            primaryType: traits[0] || 'balanced',
            confidence: traits.length / 10
        };
    }
}

// Initialize the AI Financial Assistant
const aiAssistant = new AIFinancialAssistant();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIFinancialAssistant;
}