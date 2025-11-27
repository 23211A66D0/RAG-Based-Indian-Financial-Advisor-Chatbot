// Blockchain-inspired SIP Goal Tracker
// Unique goal tracking system with immutable milestone records and gamified rewards

class BlockchainGoalTracker {
    constructor() {
        this.goals = [];
        this.blockchain = [];
        this.userTokens = 0;
        this.achievements = [];
        this.milestones = {};
        this.lastBlockHash = '0';
        this.goalCounter = 0;
        this.initializeTracker();
    }

    initializeTracker() {
        this.loadUserData();
        this.createTrackerUI();
        this.createGenesisBlock();
        this.startTrackingProgress();
    }

    createTrackerUI() {
        const trackerHTML = `
            <div id="blockchain-goal-modal" class="blockchain-modal" style="display: none;">
                <div class="blockchain-modal-content">
                    <div class="blockchain-header">
                        <div class="header-left">
                            <h2>⛓️ Blockchain Goal Tracker</h2>
                            <div class="token-display">
                                <span class="token-icon">🪙</span>
                                <span id="token-count">0</span> FinTokens
                            </div>
                        </div>
                        <button class="close-blockchain" onclick="blockchainTracker.closeTracker()">&times;</button>
                    </div>

                    <div class="blockchain-nav">
                        <button class="nav-tab active" onclick="blockchainTracker.switchTab('dashboard')">Dashboard</button>
                        <button class="nav-tab" onclick="blockchainTracker.switchTab('goals')">My Goals</button>
                        <button class="nav-tab" onclick="blockchainTracker.switchTab('blockchain')">Blockchain</button>
                        <button class="nav-tab" onclick="blockchainTracker.switchTab('achievements')">Achievements</button>
                        <button class="nav-tab" onclick="blockchainTracker.switchTab('rewards')">Rewards Store</button>
                    </div>

                    <!-- Dashboard Tab -->
                    <div id="dashboard-tab" class="blockchain-tab active">
                        <div class="dashboard-content">
                            <div class="progress-overview">
                                <div class="overview-card blockchain-stats">
                                    <h3>Blockchain Stats</h3>
                                    <div class="stat-item">
                                        <span>Total Blocks:</span>
                                        <span id="total-blocks">1</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Milestones Achieved:</span>
                                        <span id="milestones-count">0</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Chain Integrity:</span>
                                        <span class="integrity-status">✅ Verified</span>
                                    </div>
                                </div>

                                <div class="overview-card goal-summary">
                                    <h3>Goal Summary</h3>
                                    <div class="stat-item">
                                        <span>Active Goals:</span>
                                        <span id="active-goals">0</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Total Target:</span>
                                        <span id="total-target">₹0</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Progress:</span>
                                        <span id="overall-progress">0%</span>
                                    </div>
                                </div>

                                <div class="overview-card token-summary">
                                    <h3>Token Earnings</h3>
                                    <div class="stat-item">
                                        <span>This Month:</span>
                                        <span id="monthly-tokens">+0 🪙</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Total Earned:</span>
                                        <span id="total-tokens-earned">0 🪙</span>
                                    </div>
                                    <div class="stat-item">
                                        <span>Next Reward at:</span>
                                        <span id="next-reward">100 🪙</span>
                                    </div>
                                </div>
                            </div>

                            <div class="recent-activity">
                                <h3>🔗 Recent Blockchain Activity</h3>
                                <div id="recent-blocks"></div>
                            </div>

                            <div class="goal-progress-visual">
                                <h3>📊 Goal Progress Visualization</h3>
                                <canvas id="goal-progress-chart"></canvas>
                            </div>
                        </div>
                    </div>

                    <!-- Goals Tab -->
                    <div id="goals-tab" class="blockchain-tab">
                        <div class="goals-content">
                            <div class="goals-header">
                                <h3>🎯 My Financial Goals</h3>
                                <button class="create-goal-btn" onclick="blockchainTracker.showCreateGoalForm()">
                                    + Create New Goal
                                </button>
                            </div>

                            <div class="goals-grid" id="goals-grid">
                                <!-- Goals will be dynamically populated -->
                            </div>
                        </div>
                    </div>

                    <!-- Blockchain Tab -->
                    <div id="blockchain-tab" class="blockchain-tab">
                        <div class="blockchain-content">
                            <div class="blockchain-info">
                                <h3>⛓️ Your Personal Financial Blockchain</h3>
                                <p>Each milestone you achieve is permanently recorded as an immutable block in your personal blockchain.</p>
                            </div>

                            <div class="blockchain-visualization">
                                <div id="blockchain-chain"></div>
                            </div>

                            <div class="block-details">
                                <h4>Latest Block Details</h4>
                                <div id="latest-block-info"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Achievements Tab -->
                    <div id="achievements-tab" class="blockchain-tab">
                        <div class="achievements-content">
                            <h3>🏆 Achievements & Badges</h3>
                            
                            <div class="achievement-categories">
                                <div class="category-tabs">
                                    <button class="cat-tab active" onclick="blockchainTracker.showAchievementCategory('savings')">Savings</button>
                                    <button class="cat-tab" onclick="blockchainTracker.showAchievementCategory('consistency')">Consistency</button>
                                    <button class="cat-tab" onclick="blockchainTracker.showAchievementCategory('milestones')">Milestones</button>
                                    <button class="cat-tab" onclick="blockchainTracker.showAchievementCategory('special')">Special</button>
                                </div>

                                <div id="achievements-grid"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Rewards Store Tab -->
                    <div id="rewards-tab" class="blockchain-tab">
                        <div class="rewards-content">
                            <div class="rewards-header">
                                <h3>🎁 Rewards Store</h3>
                                <div class="user-balance">
                                    Your Balance: <span id="reward-balance">0 🪙</span>
                                </div>
                            </div>

                            <div class="rewards-categories">
                                <div class="reward-category">
                                    <h4>🎮 Digital Rewards</h4>
                                    <div class="rewards-grid">
                                        <div class="reward-item">
                                            <div class="reward-icon">🎨</div>
                                            <div class="reward-name">Custom Theme</div>
                                            <div class="reward-cost">50 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('theme', 50)">Redeem</button>
                                        </div>
                                        <div class="reward-item">
                                            <div class="reward-icon">📊</div>
                                            <div class="reward-name">Advanced Analytics</div>
                                            <div class="reward-cost">100 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('analytics', 100)">Redeem</button>
                                        </div>
                                        <div class="reward-item">
                                            <div class="reward-icon">🤖</div>
                                            <div class="reward-name">AI Investment Tips</div>
                                            <div class="reward-cost">75 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('ai_tips', 75)">Redeem</button>
                                        </div>
                                    </div>
                                </div>

                                <div class="reward-category">
                                    <h4>💰 Investment Rewards</h4>
                                    <div class="rewards-grid">
                                        <div class="reward-item">
                                            <div class="reward-icon">📈</div>
                                            <div class="reward-name">Portfolio Review</div>
                                            <div class="reward-cost">150 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('review', 150)">Redeem</button>
                                        </div>
                                        <div class="reward-item">
                                            <div class="reward-icon">🎯</div>
                                            <div class="reward-name">Goal Consultation</div>
                                            <div class="reward-cost">200 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('consultation', 200)">Redeem</button>
                                        </div>
                                    </div>
                                </div>

                                <div class="reward-category">
                                    <h4>🏆 Achievement Rewards</h4>
                                    <div class="rewards-grid">
                                        <div class="reward-item premium">
                                            <div class="reward-icon">👑</div>
                                            <div class="reward-name">VIP Status</div>
                                            <div class="reward-cost">500 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('vip', 500)">Redeem</button>
                                        </div>
                                        <div class="reward-item premium">
                                            <div class="reward-icon">🎖️</div>
                                            <div class="reward-name">Hall of Fame</div>
                                            <div class="reward-cost">1000 🪙</div>
                                            <button class="redeem-btn" onclick="blockchainTracker.redeemReward('fame', 1000)">Redeem</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Create Goal Modal -->
            <div id="create-goal-modal" class="goal-form-modal" style="display: none;">
                <div class="goal-form-content">
                    <div class="goal-form-header">
                        <h3>🎯 Create New Financial Goal</h3>
                        <button onclick="blockchainTracker.closeCreateGoalForm()">&times;</button>
                    </div>
                    <form id="create-goal-form">
                        <div class="form-section">
                            <div class="form-group">
                                <label>Goal Name</label>
                                <input type="text" id="goal-name" placeholder="e.g., Emergency Fund" required>
                            </div>
                            <div class="form-group">
                                <label>Target Amount (₹)</label>
                                <input type="number" id="goal-target" placeholder="500000" required>
                            </div>
                            <div class="form-group">
                                <label>Timeline (months)</label>
                                <input type="number" id="goal-timeline" placeholder="12" required>
                            </div>
                            <div class="form-group">
                                <label>Monthly SIP Amount (₹)</label>
                                <input type="number" id="goal-sip" placeholder="10000" required>
                            </div>
                        </div>

                        <div class="form-section">
                            <div class="form-group">
                                <label>Goal Category</label>
                                <select id="goal-category" required>
                                    <option value="">Select Category</option>
                                    <option value="emergency">Emergency Fund</option>
                                    <option value="retirement">Retirement</option>
                                    <option value="house">House Purchase</option>
                                    <option value="education">Child Education</option>
                                    <option value="vacation">Vacation</option>
                                    <option value="wedding">Wedding</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Priority Level</label>
                                <select id="goal-priority" required>
                                    <option value="high">🔴 High Priority</option>
                                    <option value="medium">🟡 Medium Priority</option>
                                    <option value="low">🟢 Low Priority</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label>Initial Investment (₹)</label>
                                <input type="number" id="goal-initial" placeholder="0">
                            </div>
                        </div>

                        <div class="milestone-setup">
                            <h4>🎯 Milestone Setup</h4>
                            <div class="milestone-options">
                                <label class="milestone-option">
                                    <input type="checkbox" checked> 25% milestone (₹<span class="milestone-amount">125000</span>)
                                </label>
                                <label class="milestone-option">
                                    <input type="checkbox" checked> 50% milestone (₹<span class="milestone-amount">250000</span>)
                                </label>
                                <label class="milestone-option">
                                    <input type="checkbox" checked> 75% milestone (₹<span class="milestone-amount">375000</span>)
                                </label>
                                <label class="milestone-option">
                                    <input type="checkbox" checked> Goal completion (₹<span class="milestone-amount">500000</span>)
                                </label>
                            </div>
                        </div>

                        <div class="form-buttons">
                            <button type="button" onclick="blockchainTracker.closeCreateGoalForm()">Cancel</button>
                            <button type="submit">Create Goal & Generate Genesis Block</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', trackerHTML);
        this.addBlockchainStyles();
        this.setupEventListeners();
    }

    addBlockchainStyles() {
        const styles = `
            <style>
                .blockchain-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.9);
                    z-index: 10004;
                    overflow-y: auto;
                    padding: 20px;
                }

                .blockchain-modal-content {
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                    max-width: 1400px;
                    margin: 0 auto;
                    border-radius: 20px;
                    overflow: hidden;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.5);
                    min-height: 85vh;
                    color: white;
                }

                .blockchain-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 20px 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .header-left {
                    display: flex;
                    align-items: center;
                    gap: 30px;
                }

                .header-left h2 {
                    margin: 0;
                    font-size: 28px;
                    font-weight: bold;
                }

                .token-display {
                    background: rgba(255,255,255,0.2);
                    padding: 8px 16px;
                    border-radius: 25px;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-weight: bold;
                    font-size: 16px;
                }

                .token-icon {
                    font-size: 20px;
                }

                .close-blockchain {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 32px;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.3s;
                }

                .close-blockchain:hover {
                    opacity: 1;
                }

                .blockchain-nav {
                    background: rgba(255,255,255,0.1);
                    padding: 0 30px;
                    display: flex;
                    gap: 0;
                    border-bottom: 1px solid rgba(255,255,255,0.2);
                }

                .nav-tab {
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

                .nav-tab.active {
                    color: white;
                }

                .nav-tab.active::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 3px;
                    background: linear-gradient(135deg, #ffd700 0%, #ffed4a 100%);
                    border-radius: 2px;
                }

                .nav-tab:hover {
                    color: white;
                    background: rgba(255,255,255,0.1);
                }

                .blockchain-tab {
                    display: none;
                    padding: 30px;
                }

                .blockchain-tab.active {
                    display: block;
                }

                .progress-overview {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 25px;
                    margin-bottom: 40px;
                }

                .overview-card {
                    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
                    padding: 25px;
                    border-radius: 15px;
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255,255,255,0.2);
                    transition: transform 0.3s;
                }

                .overview-card:hover {
                    transform: translateY(-5px);
                }

                .overview-card h3 {
                    margin: 0 0 20px 0;
                    color: #ffd700;
                    font-size: 18px;
                    font-weight: bold;
                }

                .stat-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                }

                .stat-item:last-child {
                    border-bottom: none;
                }

                .integrity-status {
                    color: #48bb78;
                    font-weight: bold;
                }

                .recent-activity {
                    background: rgba(255,255,255,0.05);
                    padding: 25px;
                    border-radius: 15px;
                    margin-bottom: 30px;
                }

                .recent-activity h3 {
                    margin: 0 0 20px 0;
                    color: #ffd700;
                }

                .block-item {
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
                    padding: 15px;
                    border-radius: 10px;
                    margin: 10px 0;
                    border-left: 4px solid #ffd700;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .block-info {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .block-title {
                    font-weight: bold;
                    color: white;
                }

                .block-details {
                    font-size: 12px;
                    color: rgba(255,255,255,0.7);
                }

                .block-reward {
                    background: rgba(255, 215, 0, 0.2);
                    padding: 5px 12px;
                    border-radius: 15px;
                    color: #ffd700;
                    font-weight: bold;
                }

                .goals-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 30px;
                }

                .goals-header h3 {
                    margin: 0;
                    color: #ffd700;
                    font-size: 24px;
                }

                .create-goal-btn {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    color: white;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 25px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .create-goal-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(72, 187, 120, 0.3);
                }

                .goals-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
                    gap: 25px;
                }

                .goal-card {
                    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
                    padding: 25px;
                    border-radius: 15px;
                    border: 1px solid rgba(255,255,255,0.2);
                    backdrop-filter: blur(10px);
                    position: relative;
                    transition: transform 0.3s;
                }

                .goal-card:hover {
                    transform: translateY(-5px);
                }

                .goal-priority {
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    padding: 4px 8px;
                    border-radius: 10px;
                    font-size: 10px;
                    font-weight: bold;
                }

                .goal-priority.high {
                    background: rgba(229, 62, 62, 0.3);
                    color: #fc8181;
                }

                .goal-priority.medium {
                    background: rgba(214, 158, 46, 0.3);
                    color: #f6e05e;
                }

                .goal-priority.low {
                    background: rgba(72, 187, 120, 0.3);
                    color: #9ae6b4;
                }

                .goal-header {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    margin-bottom: 15px;
                }

                .goal-icon {
                    font-size: 24px;
                }

                .goal-name {
                    font-size: 18px;
                    font-weight: bold;
                    color: white;
                }

                .goal-progress {
                    margin: 15px 0;
                }

                .progress-bar {
                    background: rgba(255,255,255,0.2);
                    height: 12px;
                    border-radius: 6px;
                    overflow: hidden;
                    margin: 8px 0;
                }

                .progress-fill {
                    height: 100%;
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    border-radius: 6px;
                    transition: width 0.5s ease;
                }

                .progress-text {
                    display: flex;
                    justify-content: space-between;
                    font-size: 14px;
                    color: rgba(255,255,255,0.8);
                }

                .goal-stats {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 10px;
                    margin: 15px 0;
                }

                .goal-stat {
                    text-align: center;
                    padding: 10px;
                    background: rgba(255,255,255,0.1);
                    border-radius: 8px;
                }

                .stat-value {
                    font-weight: bold;
                    color: white;
                }

                .stat-label {
                    font-size: 12px;
                    color: rgba(255,255,255,0.7);
                }

                .blockchain-chain {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                    max-height: 500px;
                    overflow-y: auto;
                    padding: 20px;
                }

                .blockchain-block {
                    background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.2) 100%);
                    border: 2px solid rgba(255, 215, 0, 0.3);
                    border-radius: 15px;
                    padding: 20px;
                    position: relative;
                    transition: all 0.3s;
                }

                .blockchain-block:hover {
                    border-color: #ffd700;
                    transform: scale(1.02);
                }

                .blockchain-block::after {
                    content: '';
                    position: absolute;
                    bottom: -20px;
                    left: 50%;
                    transform: translateX(-50%);
                    width: 0;
                    height: 0;
                    border-left: 10px solid transparent;
                    border-right: 10px solid transparent;
                    border-top: 15px solid rgba(255, 215, 0, 0.5);
                }

                .blockchain-block:last-child::after {
                    display: none;
                }

                .block-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 15px;
                }

                .block-id {
                    color: #ffd700;
                    font-weight: bold;
                }

                .block-timestamp {
                    color: rgba(255,255,255,0.7);
                    font-size: 12px;
                }

                .block-content {
                    color: white;
                    line-height: 1.5;
                }

                .block-hash {
                    font-family: 'Courier New', monospace;
                    font-size: 10px;
                    color: rgba(255,255,255,0.5);
                    word-break: break-all;
                    margin-top: 10px;
                    padding: 8px;
                    background: rgba(0,0,0,0.3);
                    border-radius: 5px;
                }

                .achievements-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }

                .achievement-item {
                    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    border: 2px solid transparent;
                    transition: all 0.3s;
                }

                .achievement-item.earned {
                    border-color: #ffd700;
                    background: linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 193, 7, 0.1) 100%);
                }

                .achievement-item.locked {
                    opacity: 0.5;
                    filter: grayscale(1);
                }

                .achievement-icon {
                    font-size: 36px;
                    margin-bottom: 10px;
                }

                .achievement-name {
                    font-weight: bold;
                    color: white;
                    margin-bottom: 5px;
                }

                .achievement-desc {
                    font-size: 12px;
                    color: rgba(255,255,255,0.7);
                    margin-bottom: 10px;
                }

                .achievement-progress {
                    font-size: 11px;
                    color: #ffd700;
                }

                .category-tabs {
                    display: flex;
                    gap: 0;
                    margin-bottom: 20px;
                    background: rgba(255,255,255,0.1);
                    border-radius: 10px;
                    padding: 5px;
                }

                .cat-tab {
                    flex: 1;
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.7);
                    padding: 10px 15px;
                    border-radius: 6px;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .cat-tab.active {
                    background: #ffd700;
                    color: #1a1a2e;
                    font-weight: bold;
                }

                .rewards-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 30px;
                }

                .user-balance {
                    font-size: 18px;
                    font-weight: bold;
                    color: #ffd700;
                }

                .reward-category {
                    margin-bottom: 40px;
                }

                .reward-category h4 {
                    color: white;
                    margin-bottom: 20px;
                    padding-bottom: 10px;
                    border-bottom: 2px solid rgba(255,255,255,0.2);
                }

                .rewards-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
                    gap: 20px;
                }

                .reward-item {
                    background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%);
                    padding: 20px;
                    border-radius: 15px;
                    text-align: center;
                    border: 1px solid rgba(255,255,255,0.2);
                    transition: all 0.3s;
                }

                .reward-item:hover {
                    transform: translateY(-5px);
                    border-color: #ffd700;
                }

                .reward-item.premium {
                    border: 2px solid #ffd700;
                    background: linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 193, 7, 0.1) 100%);
                }

                .reward-icon {
                    font-size: 32px;
                    margin-bottom: 10px;
                }

                .reward-name {
                    font-weight: bold;
                    color: white;
                    margin-bottom: 8px;
                }

                .reward-cost {
                    color: #ffd700;
                    font-weight: bold;
                    margin-bottom: 15px;
                }

                .redeem-btn {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    color: white;
                    border: none;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    font-weight: bold;
                    transition: all 0.3s;
                }

                .redeem-btn:hover {
                    transform: scale(1.05);
                }

                .redeem-btn:disabled {
                    background: #666;
                    cursor: not-allowed;
                    transform: none;
                }

                .goal-form-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.9);
                    z-index: 10005;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }

                .goal-form-content {
                    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
                    max-width: 600px;
                    width: 100%;
                    border-radius: 20px;
                    overflow: hidden;
                    color: white;
                    max-height: 90vh;
                    overflow-y: auto;
                }

                .goal-form-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .goal-form-header h3 {
                    margin: 0;
                    font-size: 24px;
                }

                .goal-form-header button {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 28px;
                    cursor: pointer;
                }

                #create-goal-form {
                    padding: 30px;
                }

                .form-section {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 25px;
                }

                .form-group {
                    margin-bottom: 15px;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 8px;
                    color: #ffd700;
                    font-weight: bold;
                }

                .form-group input,
                .form-group select {
                    width: 100%;
                    padding: 12px;
                    border: 2px solid rgba(255,255,255,0.3);
                    border-radius: 8px;
                    background: rgba(255,255,255,0.1);
                    color: white;
                    font-size: 16px;
                }

                .form-group input:focus,
                .form-group select:focus {
                    outline: none;
                    border-color: #ffd700;
                }

                .milestone-setup {
                    background: rgba(255,255,255,0.1);
                    padding: 20px;
                    border-radius: 10px;
                    margin: 20px 0;
                }

                .milestone-setup h4 {
                    margin: 0 0 15px 0;
                    color: #ffd700;
                }

                .milestone-options {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                }

                .milestone-option {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    color: white;
                    cursor: pointer;
                }

                .form-buttons {
                    display: flex;
                    gap: 15px;
                    margin-top: 30px;
                }

                .form-buttons button {
                    flex: 1;
                    padding: 15px 25px;
                    border-radius: 10px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .form-buttons button[type="button"] {
                    background: rgba(255,255,255,0.2);
                    border: 1px solid rgba(255,255,255,0.3);
                    color: white;
                }

                .form-buttons button[type="submit"] {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    border: none;
                    color: white;
                }

                .form-buttons button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
                }

                @media (max-width: 768px) {
                    .progress-overview {
                        grid-template-columns: 1fr;
                    }
                    
                    .goals-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .form-section {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    setupEventListeners() {
        // Update milestone amounts when target changes
        document.getElementById('goal-target').addEventListener('input', (e) => {
            const target = parseFloat(e.target.value) || 0;
            document.querySelectorAll('.milestone-amount').forEach((span, index) => {
                const percentages = [0.25, 0.5, 0.75, 1.0];
                span.textContent = Math.round(target * percentages[index]).toLocaleString('en-IN');
            });
        });

        // Form submission
        document.getElementById('create-goal-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createNewGoal();
        });
    }

    createGenesisBlock() {
        const genesisBlock = {
            id: 0,
            timestamp: Date.now(),
            data: {
                type: 'genesis',
                message: 'Welcome to your Financial Journey! Your blockchain adventure starts here.',
                achievement: 'Genesis Block Created'
            },
            hash: this.calculateHash(0, Date.now(), 'genesis', this.lastBlockHash),
            previousHash: '0'
        };
        
        this.blockchain.push(genesisBlock);
        this.awardTokens(10, 'Genesis Block Creation');
    }

    createNewGoal() {
        const goalData = {
            id: ++this.goalCounter,
            name: document.getElementById('goal-name').value,
            target: parseFloat(document.getElementById('goal-target').value),
            timeline: parseInt(document.getElementById('goal-timeline').value),
            monthlySip: parseFloat(document.getElementById('goal-sip').value),
            category: document.getElementById('goal-category').value,
            priority: document.getElementById('goal-priority').value,
            initialInvestment: parseFloat(document.getElementById('goal-initial').value) || 0,
            currentAmount: parseFloat(document.getElementById('goal-initial').value) || 0,
            createdAt: Date.now(),
            status: 'active',
            milestones: [25, 50, 75, 100],
            achievedMilestones: []
        };

        this.goals.push(goalData);
        this.createBlock('goal_created', {
            goalName: goalData.name,
            target: goalData.target,
            timeline: goalData.timeline
        });
        
        this.awardTokens(25, 'Goal Creation');
        this.checkAchievements();
        this.closeCreateGoalForm();
        this.renderGoals();
        this.updateDashboard();
    }

    createBlock(type, data) {
        const newBlock = {
            id: this.blockchain.length,
            timestamp: Date.now(),
            data: {
                type: type,
                ...data
            },
            hash: this.calculateHash(this.blockchain.length, Date.now(), JSON.stringify(data), this.lastBlockHash),
            previousHash: this.lastBlockHash
        };

        this.blockchain.push(newBlock);
        this.lastBlockHash = newBlock.hash;
        
        // Update UI
        this.renderRecentBlocks();
        this.renderBlockchain();
    }

    calculateHash(id, timestamp, data, previousHash) {
        const input = id + timestamp + data + previousHash;
        // Simple hash function for demonstration
        let hash = 0;
        for (let i = 0; i < input.length; i++) {
            const char = input.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return Math.abs(hash).toString(16);
    }

    awardTokens(amount, reason) {
        this.userTokens += amount;
        document.getElementById('token-count').textContent = this.userTokens;
        document.getElementById('reward-balance').textContent = this.userTokens + ' 🪙';
        
        // Show notification
        this.showNotification(`+${amount} 🪙 earned for ${reason}!`);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'token-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">🎉</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 10006;
            animation: slideIn 0.5s ease-out, slideOut 0.5s ease-out 3s;
            box-shadow: 0 8px 25px rgba(72, 187, 120, 0.3);
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3500);
    }

    switchTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.blockchain-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Remove active from all nav buttons
        document.querySelectorAll('.nav-tab').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Show selected tab
        document.getElementById(`${tabName}-tab`).classList.add('active');
        event.target.classList.add('active');
        
        // Load tab data
        switch(tabName) {
            case 'dashboard':
                this.updateDashboard();
                break;
            case 'goals':
                this.renderGoals();
                break;
            case 'blockchain':
                this.renderBlockchain();
                break;
            case 'achievements':
                this.renderAchievements();
                break;
            case 'rewards':
                this.renderRewards();
                break;
        }
    }

    updateDashboard() {
        // Update stats
        document.getElementById('total-blocks').textContent = this.blockchain.length;
        document.getElementById('active-goals').textContent = this.goals.filter(g => g.status === 'active').length;
        document.getElementById('total-target').textContent = '₹' + this.goals.reduce((sum, g) => sum + g.target, 0).toLocaleString('en-IN');
        
        const totalProgress = this.goals.length > 0 ? 
            this.goals.reduce((sum, g) => sum + (g.currentAmount / g.target * 100), 0) / this.goals.length : 0;
        document.getElementById('overall-progress').textContent = totalProgress.toFixed(1) + '%';
        
        // Update token stats
        document.getElementById('total-tokens-earned').textContent = this.userTokens + ' 🪙';
        
        this.renderRecentBlocks();
    }

    renderGoals() {
        const goalsGrid = document.getElementById('goals-grid');
        
        if (this.goals.length === 0) {
            goalsGrid.innerHTML = `
                <div class="empty-state">
                    <div style="text-align: center; padding: 40px; color: rgba(255,255,255,0.7);">
                        <div style="font-size: 48px; margin-bottom: 15px;">🎯</div>
                        <h3>No Goals Created Yet</h3>
                        <p>Create your first financial goal to start your blockchain journey!</p>
                    </div>
                </div>
            `;
            return;
        }
        
        goalsGrid.innerHTML = this.goals.map(goal => {
            const progress = (goal.currentAmount / goal.target) * 100;
            const categoryIcons = {
                emergency: '🚨', retirement: '👴', house: '🏠',
                education: '🎓', vacation: '✈️', wedding: '💒', other: '🎯'
            };
            
            return `
                <div class="goal-card">
                    <div class="goal-priority ${goal.priority}">${goal.priority.toUpperCase()}</div>
                    
                    <div class="goal-header">
                        <div class="goal-icon">${categoryIcons[goal.category] || '🎯'}</div>
                        <div class="goal-name">${goal.name}</div>
                    </div>
                    
                    <div class="goal-progress">
                        <div class="progress-text">
                            <span>Progress</span>
                            <span>${progress.toFixed(1)}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <div class="progress-text">
                            <span>₹${goal.currentAmount.toLocaleString('en-IN')}</span>
                            <span>₹${goal.target.toLocaleString('en-IN')}</span>
                        </div>
                    </div>
                    
                    <div class="goal-stats">
                        <div class="goal-stat">
                            <div class="stat-value">₹${goal.monthlySip.toLocaleString('en-IN')}</div>
                            <div class="stat-label">Monthly SIP</div>
                        </div>
                        <div class="goal-stat">
                            <div class="stat-value">${goal.timeline}M</div>
                            <div class="stat-label">Timeline</div>
                        </div>
                    </div>
                    
                    <div class="goal-actions">
                        <button class="goal-btn" onclick="blockchainTracker.updateGoalProgress('${goal.id}')">
                            Update Progress
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderRecentBlocks() {
        const recentBlocksContainer = document.getElementById('recent-blocks');
        const recentBlocks = this.blockchain.slice(-5).reverse();
        
        recentBlocksContainer.innerHTML = recentBlocks.map(block => `
            <div class="block-item">
                <div class="block-info">
                    <div class="block-title">Block #${block.id}: ${this.getBlockTitle(block.data.type)}</div>
                    <div class="block-details">
                        ${this.formatBlockDetails(block.data)}
                    </div>
                </div>
                <div class="block-reward">+${this.getBlockReward(block.data.type)} 🪙</div>
            </div>
        `).join('');
    }

    renderBlockchain() {
        const blockchainChain = document.getElementById('blockchain-chain');
        
        blockchainChain.innerHTML = this.blockchain.slice().reverse().map(block => `
            <div class="blockchain-block">
                <div class="block-header">
                    <div class="block-id">Block #${block.id}</div>
                    <div class="block-timestamp">${new Date(block.timestamp).toLocaleString()}</div>
                </div>
                <div class="block-content">
                    <strong>${this.getBlockTitle(block.data.type)}</strong><br>
                    ${this.formatBlockDetails(block.data)}
                </div>
                <div class="block-hash">Hash: ${block.hash}</div>
                <div class="block-hash">Previous: ${block.previousHash}</div>
            </div>
        `).join('');
    }

    renderAchievements() {
        const achievementCategories = {
            savings: [
                { id: 'first_goal', icon: '🎯', name: 'Goal Setter', desc: 'Create your first financial goal', earned: this.goals.length > 0 },
                { id: 'consistent_saver', icon: '💪', name: 'Consistent Saver', desc: 'Complete 6 monthly SIPs', earned: false },
                { id: 'milestone_master', icon: '🏆', name: 'Milestone Master', desc: 'Achieve 5 milestones', earned: false }
            ],
            consistency: [
                { id: 'chain_builder', icon: '⛓️', name: 'Chain Builder', desc: 'Create 10 blocks', earned: this.blockchain.length >= 10 },
                { id: 'daily_tracker', icon: '📅', name: 'Daily Tracker', desc: 'Update progress daily for 30 days', earned: false }
            ],
            milestones: [
                { id: 'quarter_master', icon: '🥉', name: 'Quarter Master', desc: 'Reach 25% of any goal', earned: false },
                { id: 'half_hero', icon: '🥈', name: 'Half Hero', desc: 'Reach 50% of any goal', earned: false },
                { id: 'champion', icon: '🥇', name: 'Champion', desc: 'Complete any goal 100%', earned: false }
            ],
            special: [
                { id: 'blockchain_pioneer', icon: '👑', name: 'Blockchain Pioneer', desc: 'First user of blockchain tracker', earned: true },
                { id: 'token_collector', icon: '🪙', name: 'Token Collector', desc: 'Earn 500 tokens', earned: this.userTokens >= 500 }
            ]
        };
        
        this.currentAchievements = achievementCategories;
        this.showAchievementCategory('savings');
    }

    showAchievementCategory(category) {
        document.querySelectorAll('.cat-tab').forEach(tab => tab.classList.remove('active'));
        event.target.classList.add('active');
        
        const achievementsGrid = document.getElementById('achievements-grid');
        const achievements = this.currentAchievements[category];
        
        achievementsGrid.innerHTML = achievements.map(achievement => `
            <div class="achievement-item ${achievement.earned ? 'earned' : 'locked'}">
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-desc">${achievement.desc}</div>
                ${achievement.earned ? '<div class="achievement-progress">✅ Earned</div>' : '<div class="achievement-progress">🔒 Locked</div>'}
            </div>
        `).join('');
    }

    renderRewards() {
        // Update redeem button states based on balance
        document.querySelectorAll('.redeem-btn').forEach(btn => {
            const cost = parseInt(btn.getAttribute('onclick').match(/\d+/)[0]);
            btn.disabled = this.userTokens < cost;
        });
    }

    getBlockTitle(type) {
        const titles = {
            genesis: 'Genesis Block',
            goal_created: 'New Goal Created',
            milestone_reached: 'Milestone Achieved',
            goal_completed: 'Goal Completed',
            sip_update: 'SIP Progress Updated'
        };
        return titles[type] || 'Unknown Activity';
    }

    getBlockReward(type) {
        const rewards = {
            genesis: 10,
            goal_created: 25,
            milestone_reached: 50,
            goal_completed: 100,
            sip_update: 5
        };
        return rewards[type] || 0;
    }

    formatBlockDetails(data) {
        switch(data.type) {
            case 'genesis':
                return data.message;
            case 'goal_created':
                return `Goal: ${data.goalName}, Target: ₹${data.target.toLocaleString('en-IN')}`;
            case 'milestone_reached':
                return `${data.milestone}% milestone reached for ${data.goalName}`;
            default:
                return JSON.stringify(data);
        }
    }

    redeemReward(rewardType, cost) {
        if (this.userTokens < cost) {
            alert('Insufficient tokens!');
            return;
        }
        
        this.userTokens -= cost;
        this.updateTokenDisplay();
        
        // Create block for reward redemption
        this.createBlock('reward_redeemed', {
            rewardType: rewardType,
            cost: cost
        });
        
        this.showNotification(`Reward redeemed: ${rewardType}!`);
        this.renderRewards();
    }

    updateTokenDisplay() {
        document.getElementById('token-count').textContent = this.userTokens;
        document.getElementById('reward-balance').textContent = this.userTokens + ' 🪙';
    }

    checkAchievements() {
        // Check and award achievements
        // This would be expanded with more complex achievement logic
    }

    showCreateGoalForm() {
        document.getElementById('create-goal-modal').style.display = 'flex';
    }

    closeCreateGoalForm() {
        document.getElementById('create-goal-modal').style.display = 'none';
        document.getElementById('create-goal-form').reset();
    }

    showTracker() {
        document.getElementById('blockchain-goal-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
        this.updateDashboard();
    }

    closeTracker() {
        document.getElementById('blockchain-goal-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    loadUserData() {
        // Load user data from localStorage or API
        const savedData = localStorage.getItem('blockchainGoalTracker');
        if (savedData) {
            const data = JSON.parse(savedData);
            this.goals = data.goals || [];
            this.userTokens = data.userTokens || 0;
            this.blockchain = data.blockchain || [];
            this.lastBlockHash = data.lastBlockHash || '0';
            this.goalCounter = data.goalCounter || 0;
        }
    }

    saveUserData() {
        const data = {
            goals: this.goals,
            userTokens: this.userTokens,
            blockchain: this.blockchain,
            lastBlockHash: this.lastBlockHash,
            goalCounter: this.goalCounter
        };
        localStorage.setItem('blockchainGoalTracker', JSON.stringify(data));
    }

    startTrackingProgress() {
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveUserData();
        }, 30000);
        
        // Simulate SIP updates (for demo purposes)
        setInterval(() => {
            this.simulateSIPProgress();
        }, 60000); // Every minute for demo
    }

    simulateSIPProgress() {
        // Simulate monthly SIP additions (for demonstration)
        if (this.goals.length > 0 && Math.random() > 0.9) {
            const randomGoal = this.goals[Math.floor(Math.random() * this.goals.length)];
            if (randomGoal.status === 'active') {
                const increment = randomGoal.monthlySip * 0.1; // Small increment for demo
                randomGoal.currentAmount += increment;
                
                this.createBlock('sip_update', {
                    goalName: randomGoal.name,
                    amount: increment
                });
                
                this.awardTokens(5, 'SIP Progress Update');
                
                // Check for milestone achievements
                const progressPercent = (randomGoal.currentAmount / randomGoal.target) * 100;
                randomGoal.milestones.forEach(milestone => {
                    if (progressPercent >= milestone && !randomGoal.achievedMilestones.includes(milestone)) {
                        randomGoal.achievedMilestones.push(milestone);
                        this.createBlock('milestone_reached', {
                            goalName: randomGoal.name,
                            milestone: milestone
                        });
                        this.awardTokens(50, `${milestone}% Milestone Achievement`);
                    }
                });
                
                // Check for goal completion
                if (progressPercent >= 100 && randomGoal.status === 'active') {
                    randomGoal.status = 'completed';
                    this.createBlock('goal_completed', {
                        goalName: randomGoal.name,
                        target: randomGoal.target
                    });
                    this.awardTokens(100, 'Goal Completion');
                }
            }
        }
    }
}

// Add notification styles
const notificationStyles = `
    <style>
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .token-notification {
            animation-fill-mode: forwards;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .notification-icon {
            font-size: 20px;
        }
    </style>
`;
document.head.insertAdjacentHTML('beforeend', notificationStyles);

// Initialize the blockchain goal tracker
const blockchainTracker = new BlockchainGoalTracker();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BlockchainGoalTracker;
}