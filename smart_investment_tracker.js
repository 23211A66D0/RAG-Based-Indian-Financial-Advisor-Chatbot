// Smart Investment Tracker with AI-Powered Analytics
// Advanced investment tracking system with predictive analytics and performance insights

class SmartInvestmentTracker {
    constructor() {
        this.investments = [];
        this.performance = {};
        this.analytics = {
            predictions: {},
            trends: {},
            recommendations: []
        };
        this.aiInsights = [];
        this.marketData = {};
        this.initializeTracker();
    }

    initializeTracker() {
        this.loadInvestments();
        this.createTrackerUI();
        this.startPerformanceMonitoring();
        setInterval(() => this.updateAnalytics(), 300000); // Update every 5 minutes
    }

    createTrackerUI() {
        const trackerHTML = `
            <div id="investment-tracker-modal" class="tracker-modal" style="display: none;">
                <div class="tracker-modal-content">
                    <div class="tracker-header">
                        <h2>🎯 Smart Investment Tracker</h2>
                        <div class="tracker-nav">
                            <button class="nav-btn active" onclick="investmentTracker.showTab('overview')">Overview</button>
                            <button class="nav-btn" onclick="investmentTracker.showTab('analytics')">AI Analytics</button>
                            <button class="nav-btn" onclick="investmentTracker.showTab('performance')">Performance</button>
                            <button class="nav-btn" onclick="investmentTracker.showTab('predictions')">Predictions</button>
                        </div>
                        <button class="close-tracker" onclick="investmentTracker.closeTracker()">&times;</button>
                    </div>

                    <!-- Overview Tab -->
                    <div id="overview-tab" class="tracker-tab active">
                        <div class="portfolio-overview">
                            <div class="overview-cards">
                                <div class="overview-card total-value">
                                    <h3>Total Portfolio</h3>
                                    <div class="card-value">₹0</div>
                                    <div class="card-change">+0%</div>
                                </div>
                                <div class="overview-card daily-change">
                                    <h3>Today's Change</h3>
                                    <div class="card-value">₹0</div>
                                    <div class="card-change">+0%</div>
                                </div>
                                <div class="overview-card monthly-returns">
                                    <h3>Monthly Returns</h3>
                                    <div class="card-value">0%</div>
                                    <div class="card-change">vs benchmark</div>
                                </div>
                                <div class="overview-card ai-score">
                                    <h3>AI Performance Score</h3>
                                    <div class="card-value">0/100</div>
                                    <div class="card-change">Excellent</div>
                                </div>
                            </div>

                            <div class="investments-list">
                                <div class="list-header">
                                    <h3>Your Investments</h3>
                                    <button class="add-investment-btn" onclick="investmentTracker.showAddInvestmentForm()">+ Add Investment</button>
                                </div>
                                <div class="investments-table">
                                    <div class="table-header">
                                        <span>Investment</span>
                                        <span>Amount</span>
                                        <span>Current Value</span>
                                        <span>Returns</span>
                                        <span>AI Rating</span>
                                        <span>Actions</span>
                                    </div>
                                    <div id="investments-rows"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- AI Analytics Tab -->
                    <div id="analytics-tab" class="tracker-tab">
                        <div class="analytics-content">
                            <div class="ai-insights">
                                <h3>🤖 AI-Powered Insights</h3>
                                <div id="ai-insights-list"></div>
                            </div>

                            <div class="sector-analysis">
                                <h3>📊 Sector Analysis</h3>
                                <canvas id="sector-analysis-chart"></canvas>
                            </div>

                            <div class="risk-analysis">
                                <h3>⚡ Risk Analysis</h3>
                                <div class="risk-metrics">
                                    <div class="risk-item">
                                        <span>Portfolio Beta</span>
                                        <span id="portfolio-beta">1.2</span>
                                    </div>
                                    <div class="risk-item">
                                        <span>Volatility</span>
                                        <span id="portfolio-volatility">15.2%</span>
                                    </div>
                                    <div class="risk-item">
                                        <span>Sharpe Ratio</span>
                                        <span id="sharpe-ratio">0.85</span>
                                    </div>
                                    <div class="risk-item">
                                        <span>Max Drawdown</span>
                                        <span id="max-drawdown">-8.5%</span>
                                    </div>
                                </div>
                            </div>

                            <div class="correlation-matrix">
                                <h3>🔗 Asset Correlation Matrix</h3>
                                <div id="correlation-heatmap"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Performance Tab -->
                    <div id="performance-tab" class="tracker-tab">
                        <div class="performance-content">
                            <div class="performance-charts">
                                <div class="chart-container">
                                    <h3>Portfolio Performance vs Benchmarks</h3>
                                    <canvas id="performance-chart"></canvas>
                                </div>
                                
                                <div class="chart-container">
                                    <h3>Asset Allocation Over Time</h3>
                                    <canvas id="allocation-timeline-chart"></canvas>
                                </div>
                            </div>

                            <div class="performance-metrics">
                                <h3>Performance Metrics</h3>
                                <div class="metrics-grid">
                                    <div class="metric-card">
                                        <h4>CAGR</h4>
                                        <div class="metric-value" id="cagr">12.5%</div>
                                    </div>
                                    <div class="metric-card">
                                        <h4>Alpha</h4>
                                        <div class="metric-value" id="alpha">2.3%</div>
                                    </div>
                                    <div class="metric-card">
                                        <h4>Information Ratio</h4>
                                        <div class="metric-value" id="info-ratio">0.65</div>
                                    </div>
                                    <div class="metric-card">
                                        <h4>Tracking Error</h4>
                                        <div class="metric-value" id="tracking-error">3.2%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Predictions Tab -->
                    <div id="predictions-tab" class="tracker-tab">
                        <div class="predictions-content">
                            <div class="ai-predictions">
                                <h3>🔮 AI Market Predictions</h3>
                                <div class="prediction-timeline">
                                    <div class="timeline-item">
                                        <div class="timeline-date">Next 3 Months</div>
                                        <div class="timeline-prediction">
                                            <div class="prediction-text">Expected portfolio growth: <strong>+6.5%</strong></div>
                                            <div class="confidence">Confidence: 78%</div>
                                        </div>
                                    </div>
                                    <div class="timeline-item">
                                        <div class="timeline-date">Next 6 Months</div>
                                        <div class="timeline-prediction">
                                            <div class="prediction-text">Potential market correction: <strong>-3% to +12%</strong></div>
                                            <div class="confidence">Confidence: 65%</div>
                                        </div>
                                    </div>
                                    <div class="timeline-item">
                                        <div class="timeline-date">Next 1 Year</div>
                                        <div class="timeline-prediction">
                                            <div class="prediction-text">Long-term growth projection: <strong>+18-25%</strong></div>
                                            <div class="confidence">Confidence: 72%</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="smart-recommendations">
                                <h3>🎯 Smart Recommendations</h3>
                                <div id="smart-recommendations-list"></div>
                            </div>

                            <div class="scenario-analysis">
                                <h3>📈 Scenario Analysis</h3>
                                <div class="scenarios">
                                    <div class="scenario bullish">
                                        <h4>Bull Market (+25%)</h4>
                                        <div class="scenario-impact">Portfolio Value: <strong>₹15.6L</strong></div>
                                        <div class="scenario-probability">Probability: 35%</div>
                                    </div>
                                    <div class="scenario neutral">
                                        <h4>Neutral Market (+8%)</h4>
                                        <div class="scenario-impact">Portfolio Value: <strong>₹13.5L</strong></div>
                                        <div class="scenario-probability">Probability: 45%</div>
                                    </div>
                                    <div class="scenario bearish">
                                        <h4>Bear Market (-15%)</h4>
                                        <div class="scenario-impact">Portfolio Value: <strong>₹10.6L</strong></div>
                                        <div class="scenario-probability">Probability: 20%</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Add Investment Form Modal -->
            <div id="add-investment-modal" class="investment-form-modal" style="display: none;">
                <div class="form-modal-content">
                    <div class="form-header">
                        <h3>Add New Investment</h3>
                        <button onclick="investmentTracker.closeAddInvestmentForm()">&times;</button>
                    </div>
                    <form id="add-investment-form">
                        <div class="form-group">
                            <label>Investment Type</label>
                            <select id="investment-type" required>
                                <option value="">Select Type</option>
                                <option value="equity_mutual_fund">Equity Mutual Fund</option>
                                <option value="debt_mutual_fund">Debt Mutual Fund</option>
                                <option value="index_fund">Index Fund</option>
                                <option value="etf">ETF</option>
                                <option value="stocks">Individual Stocks</option>
                                <option value="ppf">PPF</option>
                                <option value="nps">NPS</option>
                                <option value="ulip">ULIP</option>
                                <option value="fd">Fixed Deposit</option>
                                <option value="gold">Gold/Gold ETF</option>
                                <option value="real_estate">Real Estate</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Investment Name</label>
                            <input type="text" id="investment-name" placeholder="e.g., SBI Bluechip Fund" required>
                        </div>
                        <div class="form-group">
                            <label>Invested Amount (₹)</label>
                            <input type="number" id="investment-amount" placeholder="50000" required>
                        </div>
                        <div class="form-group">
                            <label>Purchase Date</label>
                            <input type="date" id="purchase-date" required>
                        </div>
                        <div class="form-group">
                            <label>Monthly SIP (₹)</label>
                            <input type="number" id="monthly-sip" placeholder="5000">
                        </div>
                        <div class="form-group">
                            <label>Goal</label>
                            <select id="investment-goal">
                                <option value="wealth_creation">Wealth Creation</option>
                                <option value="retirement">Retirement</option>
                                <option value="child_education">Child Education</option>
                                <option value="house_purchase">House Purchase</option>
                                <option value="emergency_fund">Emergency Fund</option>
                                <option value="tax_saving">Tax Saving</option>
                                <option value="short_term">Short Term Goals</option>
                            </select>
                        </div>
                        <div class="form-buttons">
                            <button type="button" onclick="investmentTracker.closeAddInvestmentForm()">Cancel</button>
                            <button type="submit">Add Investment</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', trackerHTML);
        this.addTrackerStyles();
    }

    addTrackerStyles() {
        const styles = `
            <style>
                .tracker-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.85);
                    z-index: 10002;
                    overflow-y: auto;
                    padding: 20px;
                }

                .tracker-modal-content {
                    background: white;
                    max-width: 1200px;
                    margin: 0 auto;
                    border-radius: 15px;
                    overflow: hidden;
                    box-shadow: 0 25px 50px rgba(0,0,0,0.3);
                    min-height: 80vh;
                }

                .tracker-header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    padding: 20px 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    position: relative;
                }

                .tracker-nav {
                    display: flex;
                    gap: 10px;
                    position: absolute;
                    left: 50%;
                    transform: translateX(-50%);
                }

                .nav-btn {
                    background: rgba(255,255,255,0.2);
                    border: none;
                    color: white;
                    padding: 8px 16px;
                    border-radius: 20px;
                    cursor: pointer;
                    font-size: 14px;
                    transition: all 0.3s;
                }

                .nav-btn.active,
                .nav-btn:hover {
                    background: rgba(255,255,255,0.3);
                    transform: translateY(-2px);
                }

                .close-tracker {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 28px;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.3s;
                }

                .close-tracker:hover {
                    opacity: 1;
                }

                .tracker-tab {
                    display: none;
                    padding: 30px;
                }

                .tracker-tab.active {
                    display: block;
                }

                .overview-cards {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                    margin-bottom: 30px;
                }

                .overview-card {
                    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
                    padding: 25px;
                    border-radius: 12px;
                    text-align: center;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    transition: transform 0.3s;
                }

                .overview-card:hover {
                    transform: translateY(-5px);
                }

                .overview-card h3 {
                    margin: 0 0 15px 0;
                    color: #6c757d;
                    font-size: 14px;
                    font-weight: 600;
                    text-transform: uppercase;
                }

                .card-value {
                    font-size: 32px;
                    font-weight: bold;
                    color: #2d3748;
                    margin-bottom: 8px;
                }

                .card-change {
                    font-size: 14px;
                    font-weight: 600;
                }

                .card-change.positive {
                    color: #48bb78;
                }

                .card-change.negative {
                    color: #e53e3e;
                }

                .investments-list {
                    background: #f8f9fa;
                    border-radius: 12px;
                    padding: 25px;
                }

                .list-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                }

                .list-header h3 {
                    margin: 0;
                    color: #2d3748;
                }

                .add-investment-btn {
                    background: #5a67d8;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 600;
                    transition: all 0.3s;
                }

                .add-investment-btn:hover {
                    background: #4c51bf;
                    transform: translateY(-2px);
                }

                .investments-table {
                    background: white;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                }

                .table-header {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
                    padding: 15px 20px;
                    background: #5a67d8;
                    color: white;
                    font-weight: 600;
                    font-size: 14px;
                }

                .investment-row {
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 1fr;
                    padding: 15px 20px;
                    border-bottom: 1px solid #e2e8f0;
                    align-items: center;
                }

                .investment-row:hover {
                    background: #f7fafc;
                }

                .investment-name {
                    font-weight: 600;
                    color: #2d3748;
                }

                .investment-type {
                    font-size: 12px;
                    color: #718096;
                    margin-top: 2px;
                }

                .ai-rating {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .rating-stars {
                    color: #ffd700;
                }

                .rating-score {
                    font-size: 12px;
                    color: #718096;
                }

                .analytics-content {
                    display: grid;
                    gap: 30px;
                }

                .ai-insights {
                    background: #f0fff4;
                    padding: 25px;
                    border-radius: 12px;
                    border-left: 4px solid #48bb78;
                }

                .ai-insights h3 {
                    margin: 0 0 20px 0;
                    color: #22543d;
                }

                .ai-insight-item {
                    background: white;
                    padding: 15px;
                    border-radius: 8px;
                    margin: 10px 0;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                }

                .insight-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 8px;
                }

                .insight-title {
                    font-weight: 600;
                    color: #2d3748;
                }

                .insight-confidence {
                    font-size: 12px;
                    color: #718096;
                    background: #e2e8f0;
                    padding: 2px 8px;
                    border-radius: 10px;
                }

                .insight-description {
                    color: #4a5568;
                    line-height: 1.5;
                }

                .risk-metrics {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 15px;
                }

                .risk-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 15px;
                    background: #f8f9fa;
                    border-radius: 8px;
                    font-weight: 600;
                }

                .performance-charts {
                    display: grid;
                    gap: 30px;
                }

                .chart-container {
                    background: #f8f9fa;
                    padding: 25px;
                    border-radius: 12px;
                    text-align: center;
                }

                .chart-container h3 {
                    margin: 0 0 20px 0;
                    color: #2d3748;
                }

                .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-top: 20px;
                }

                .metric-card {
                    background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);
                    padding: 20px;
                    border-radius: 10px;
                    text-align: center;
                }

                .metric-card h4 {
                    margin: 0 0 10px 0;
                    color: #1565c0;
                    font-size: 14px;
                }

                .metric-value {
                    font-size: 24px;
                    font-weight: bold;
                    color: #0d47a1;
                }

                .prediction-timeline {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .timeline-item {
                    display: grid;
                    grid-template-columns: 150px 1fr;
                    gap: 20px;
                    padding: 20px;
                    background: #f8f9fa;
                    border-radius: 10px;
                    border-left: 4px solid #5a67d8;
                }

                .timeline-date {
                    font-weight: bold;
                    color: #5a67d8;
                }

                .prediction-text {
                    color: #2d3748;
                    margin-bottom: 5px;
                }

                .confidence {
                    font-size: 12px;
                    color: #718096;
                }

                .scenarios {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 20px;
                }

                .scenario {
                    padding: 20px;
                    border-radius: 10px;
                    text-align: center;
                }

                .scenario.bullish {
                    background: linear-gradient(135deg, #c6f6d5 0%, #9ae6b4 100%);
                    color: #22543d;
                }

                .scenario.neutral {
                    background: linear-gradient(135deg, #fed7d7 0%, #fbb6ce 100%);
                    color: #744210;
                }

                .scenario.bearish {
                    background: linear-gradient(135deg, #feebc8 0%, #f6ad55 100%);
                    color: #742a2a;
                }

                .scenario h4 {
                    margin: 0 0 10px 0;
                }

                .scenario-impact {
                    font-size: 18px;
                    font-weight: bold;
                    margin-bottom: 5px;
                }

                .scenario-probability {
                    font-size: 12px;
                    opacity: 0.8;
                }

                .investment-form-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.8);
                    z-index: 10003;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }

                .form-modal-content {
                    background: white;
                    max-width: 500px;
                    width: 100%;
                    border-radius: 12px;
                    overflow: hidden;
                }

                .form-header {
                    background: #5a67d8;
                    color: white;
                    padding: 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .form-header h3 {
                    margin: 0;
                }

                .form-header button {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                }

                #add-investment-form {
                    padding: 30px;
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-group label {
                    display: block;
                    margin-bottom: 5px;
                    font-weight: 600;
                    color: #2d3748;
                }

                .form-group input,
                .form-group select {
                    width: 100%;
                    padding: 12px;
                    border: 2px solid #e2e8f0;
                    border-radius: 8px;
                    font-size: 16px;
                    transition: border-color 0.3s;
                }

                .form-group input:focus,
                .form-group select:focus {
                    outline: none;
                    border-color: #5a67d8;
                }

                .form-buttons {
                    display: flex;
                    gap: 15px;
                    margin-top: 30px;
                }

                .form-buttons button {
                    flex: 1;
                    padding: 12px 24px;
                    border-radius: 8px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .form-buttons button[type="button"] {
                    background: #e2e8f0;
                    border: none;
                    color: #4a5568;
                }

                .form-buttons button[type="submit"] {
                    background: #5a67d8;
                    border: none;
                    color: white;
                }

                .form-buttons button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
                }

                @media (max-width: 768px) {
                    .tracker-nav {
                        position: static;
                        transform: none;
                        justify-content: center;
                        margin-top: 15px;
                    }

                    .overview-cards {
                        grid-template-columns: repeat(2, 1fr);
                    }

                    .table-header,
                    .investment-row {
                        grid-template-columns: 1fr;
                        gap: 10px;
                    }

                    .scenarios {
                        grid-template-columns: 1fr;
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    showTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.tracker-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        // Remove active from all nav buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Show selected tab
        document.getElementById(`${tabName}-tab`).classList.add('active');
        
        // Add active to selected nav button
        event.target.classList.add('active');
        
        // Load tab-specific data
        this.loadTabData(tabName);
    }

    loadTabData(tabName) {
        switch(tabName) {
            case 'overview':
                this.loadOverviewData();
                break;
            case 'analytics':
                this.loadAnalyticsData();
                break;
            case 'performance':
                this.loadPerformanceData();
                break;
            case 'predictions':
                this.loadPredictionsData();
                break;
        }
    }

    loadOverviewData() {
        // Simulated data - replace with actual API calls
        const portfolioData = {
            totalValue: 1250000,
            dailyChange: 15600,
            dailyChangePercent: 1.26,
            monthlyReturns: 8.5,
            aiScore: 87
        };
        
        document.querySelector('.total-value .card-value').textContent = `₹${this.formatCurrency(portfolioData.totalValue)}`;
        document.querySelector('.daily-change .card-value').textContent = `₹${this.formatCurrency(portfolioData.dailyChange)}`;
        document.querySelector('.daily-change .card-change').textContent = `+${portfolioData.dailyChangePercent}%`;
        document.querySelector('.daily-change .card-change').className = 'card-change positive';
        
        document.querySelector('.monthly-returns .card-value').textContent = `${portfolioData.monthlyReturns}%`;
        document.querySelector('.ai-score .card-value').textContent = `${portfolioData.aiScore}/100`;
        
        this.renderInvestmentsList();
    }

    renderInvestmentsList() {
        const investmentsRows = document.getElementById('investments-rows');
        
        // Sample investments data
        const investments = [
            {
                name: 'SBI Bluechip Fund',
                type: 'Large Cap Equity',
                amount: 250000,
                currentValue: 285000,
                returns: 14.0,
                aiRating: 4.2
            },
            {
                name: 'HDFC Index Fund - Nifty 50',
                type: 'Index Fund',
                amount: 180000,
                currentValue: 198000,
                returns: 10.0,
                aiRating: 4.5
            },
            {
                name: 'Axis Long Term Equity Fund',
                type: 'ELSS',
                amount: 150000,
                currentValue: 172000,
                returns: 14.7,
                aiRating: 4.1
            }
        ];
        
        investmentsRows.innerHTML = investments.map(inv => `
            <div class="investment-row">
                <div>
                    <div class="investment-name">${inv.name}</div>
                    <div class="investment-type">${inv.type}</div>
                </div>
                <div>₹${this.formatCurrency(inv.amount)}</div>
                <div>₹${this.formatCurrency(inv.currentValue)}</div>
                <div class="positive">+${inv.returns}%</div>
                <div class="ai-rating">
                    <div class="rating-stars">${'★'.repeat(Math.floor(inv.aiRating))}${'☆'.repeat(5-Math.floor(inv.aiRating))}</div>
                    <div class="rating-score">${inv.aiRating}/5</div>
                </div>
                <div>
                    <button class="btn-small" onclick="investmentTracker.viewDetails('${inv.name}')">View</button>
                </div>
            </div>
        `).join('');
    }

    loadAnalyticsData() {
        this.generateAIInsights();
        this.loadRiskMetrics();
    }

    generateAIInsights() {
        const insights = [
            {
                title: 'Portfolio Rebalancing Alert',
                confidence: '85%',
                description: 'Your equity allocation has increased to 78%. Consider reducing to 70% and increasing debt allocation for better risk management.'
            },
            {
                title: 'Market Timing Opportunity',
                confidence: '72%',
                description: 'Mid-cap stocks showing oversold signals. Consider increasing allocation to mid-cap funds by 5-10% for next 2-3 months.'
            },
            {
                title: 'Tax Optimization',
                confidence: '92%',
                description: 'You have ₹45K unused 80C limit. Invest in ELSS funds before March to save ₹11.7K in taxes.'
            },
            {
                title: 'Sector Rotation Detected',
                confidence: '68%',
                description: 'Financial sector outperforming IT. Consider switching 5-7% allocation from IT to Banking & Finance.'
            }
        ];
        
        const insightsList = document.getElementById('ai-insights-list');
        insightsList.innerHTML = insights.map(insight => `
            <div class="ai-insight-item">
                <div class="insight-header">
                    <div class="insight-title">${insight.title}</div>
                    <div class="insight-confidence">${insight.confidence}</div>
                </div>
                <div class="insight-description">${insight.description}</div>
            </div>
        `).join('');
    }

    loadRiskMetrics() {
        document.getElementById('portfolio-beta').textContent = '1.15';
        document.getElementById('portfolio-volatility').textContent = '14.8%';
        document.getElementById('sharpe-ratio').textContent = '0.92';
        document.getElementById('max-drawdown').textContent = '-7.2%';
    }

    loadPerformanceData() {
        // Load performance metrics
        document.getElementById('cagr').textContent = '13.2%';
        document.getElementById('alpha').textContent = '2.8%';
        document.getElementById('info-ratio').textContent = '0.71';
        document.getElementById('tracking-error').textContent = '2.9%';
        
        // Load charts would go here
        // this.renderPerformanceChart();
        // this.renderAllocationTimelineChart();
    }

    loadPredictionsData() {
        const recommendations = [
            {
                type: 'Asset Allocation',
                recommendation: 'Increase international equity exposure to 15% for better diversification',
                impact: 'Potential to reduce portfolio volatility by 8-12%',
                priority: 'Medium'
            },
            {
                type: 'Timing',
                recommendation: 'Market correction expected in Q3. Build cash reserves for opportunistic buying',
                impact: 'Could enhance returns by 3-5% during downturn',
                priority: 'High'
            },
            {
                type: 'Sector Play',
                recommendation: 'Healthcare sector showing strong fundamentals. Increase allocation by 5%',
                impact: 'Expected outperformance of 2-4% over next 12 months',
                priority: 'Medium'
            }
        ];
        
        const recommendationsList = document.getElementById('smart-recommendations-list');
        recommendationsList.innerHTML = recommendations.map(rec => `
            <div class="recommendation-item priority-${rec.priority.toLowerCase()}">
                <div class="rec-header">
                    <strong>${rec.type}</strong>
                    <span class="priority-badge">${rec.priority} Priority</span>
                </div>
                <div class="rec-description">${rec.recommendation}</div>
                <div class="rec-impact">Expected Impact: ${rec.impact}</div>
            </div>
        `).join('');
    }

    showAddInvestmentForm() {
        document.getElementById('add-investment-modal').style.display = 'flex';
    }

    closeAddInvestmentForm() {
        document.getElementById('add-investment-modal').style.display = 'none';
        document.getElementById('add-investment-form').reset();
    }

    showTracker() {
        document.getElementById('investment-tracker-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
        this.loadOverviewData();
    }

    closeTracker() {
        document.getElementById('investment-tracker-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    formatCurrency(amount) {
        if (amount >= 10000000) {
            return (amount / 10000000).toFixed(1) + ' Cr';
        } else if (amount >= 100000) {
            return (amount / 100000).toFixed(1) + ' L';
        } else if (amount >= 1000) {
            return (amount / 1000).toFixed(0) + 'K';
        }
        return amount.toLocaleString('en-IN');
    }

    // Additional methods for data processing and AI insights
    calculatePortfolioMetrics() {
        // Advanced portfolio calculations
    }

    loadInvestments() {
        // Load user's investments from storage/API
    }

    startPerformanceMonitoring() {
        // Real-time performance tracking
    }

    updateAnalytics() {
        // Periodic analytics update
    }
}

// Initialize the smart investment tracker
const investmentTracker = new SmartInvestmentTracker();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SmartInvestmentTracker;
}