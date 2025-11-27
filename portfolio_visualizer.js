// Smart Portfolio Visualizer for Indian Financial Advisor
// Advanced visualization with Chart.js and interactive features

class PortfolioVisualizer {
    constructor() {
        this.charts = {};
        this.portfolioData = {
            total_value: 0,
            investments: [],
            goals: [],
            risk_profile: 'moderate'
        };
        this.colors = {
            equity: '#E53E3E',
            debt: '#3182CE', 
            gold: '#D69E2E',
            real_estate: '#38A169',
            cash: '#805AD5',
            international: '#DD6B20'
        };
        this.loadChartJS();
    }

    loadChartJS() {
        if (typeof Chart === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js';
            script.onload = () => {
                console.log('Chart.js loaded successfully');
                this.initializeCharts();
            };
            document.head.appendChild(script);
        } else {
            this.initializeCharts();
        }
    }

    initializeCharts() {
        // Create portfolio containers if they don't exist
        this.createPortfolioContainers();
    }

    createPortfolioContainers() {
        if (!document.getElementById('portfolio-dashboard')) {
            const dashboardHTML = `
                <div id="portfolio-dashboard" class="portfolio-dashboard" style="display: none;">
                    <div class="dashboard-header">
                        <h2>📊 Your Portfolio Dashboard</h2>
                        <button class="close-dashboard" onclick="portfolioViz.closeDashboard()">&times;</button>
                    </div>
                    
                    <div class="portfolio-summary">
                        <div class="summary-card">
                            <h3>Total Portfolio Value</h3>
                            <div class="total-value">₹0</div>
                        </div>
                        <div class="summary-card">
                            <h3>Monthly SIP</h3>
                            <div class="monthly-sip">₹0</div>
                        </div>
                        <div class="summary-card">
                            <h3>Expected Returns</h3>
                            <div class="expected-returns">0%</div>
                        </div>
                        <div class="summary-card">
                            <h3>Risk Score</h3>
                            <div class="risk-score">0/10</div>
                        </div>
                    </div>

                    <div class="chart-container">
                        <div class="chart-section">
                            <h3>Asset Allocation</h3>
                            <canvas id="allocation-chart"></canvas>
                        </div>
                        <div class="chart-section">
                            <h3>Growth Projection (10 Years)</h3>
                            <canvas id="growth-chart"></canvas>
                        </div>
                    </div>

                    <div class="goals-section">
                        <h3>🎯 Financial Goals Progress</h3>
                        <div id="goals-list"></div>
                    </div>

                    <div class="recommendations-section">
                        <h3>🎯 AI Recommendations</h3>
                        <div id="ai-recommendations"></div>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', dashboardHTML);
            this.addPortfolioStyles();
        }
    }

    addPortfolioStyles() {
        const styles = `
            <style>
                .portfolio-dashboard {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.8);
                    z-index: 10000;
                    overflow-y: auto;
                    padding: 20px;
                }

                .dashboard-header {
                    background: white;
                    padding: 20px;
                    border-radius: 10px 10px 0 0;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 0;
                }

                .close-dashboard {
                    background: none;
                    border: none;
                    font-size: 24px;
                    cursor: pointer;
                    color: #666;
                }

                .portfolio-summary {
                    background: white;
                    padding: 20px;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 20px;
                    margin-bottom: 0;
                }

                .summary-card {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    padding: 20px;
                    border-radius: 10px;
                    color: white;
                    text-align: center;
                }

                .summary-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 14px;
                    opacity: 0.9;
                }

                .summary-card div {
                    font-size: 24px;
                    font-weight: bold;
                }

                .chart-container {
                    background: white;
                    padding: 30px;
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 30px;
                    margin-bottom: 0;
                }

                .chart-section {
                    text-align: center;
                }

                .chart-section h3 {
                    margin-bottom: 20px;
                    color: #333;
                }

                .goals-section, .recommendations-section {
                    background: white;
                    padding: 30px;
                    margin-bottom: 0;
                }

                .recommendations-section {
                    border-radius: 0 0 10px 10px;
                }

                .goal-item {
                    background: #f8f9fa;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 8px;
                    border-left: 4px solid #5a67d8;
                }

                .goal-progress {
                    background: #e2e8f0;
                    height: 8px;
                    border-radius: 4px;
                    margin-top: 10px;
                    overflow: hidden;
                }

                .goal-progress-fill {
                    height: 100%;
                    background: linear-gradient(to right, #48bb78, #38a169);
                    transition: width 0.3s ease;
                }

                .recommendation-item {
                    background: #fff5f5;
                    border-left: 4px solid #e53e3e;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 8px;
                }

                @media (max-width: 768px) {
                    .chart-container {
                        grid-template-columns: 1fr;
                    }
                    
                    .portfolio-summary {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    updatePortfolio(investmentData) {
        this.portfolioData = this.processInvestmentData(investmentData);
        this.renderDashboard();
    }

    processInvestmentData(data) {
        // Process various investment inputs into portfolio data
        const portfolio = {
            total_value: 0,
            investments: [],
            monthly_sip: 0,
            expected_return: 0,
            risk_score: 0
        };

        // Example processing for SIP data
        if (data.sip) {
            const sipAmount = data.sip.monthly_amount || 0;
            const expectedReturns = data.sip.expected_returns || 12;
            
            portfolio.investments.push({
                type: 'equity',
                name: 'Equity Mutual Funds',
                amount: sipAmount * 12 * 10, // Rough 10-year projection
                percentage: 70,
                expected_return: expectedReturns
            });

            portfolio.monthly_sip += sipAmount;
        }

        // Add debt component for balanced portfolio
        portfolio.investments.push({
            type: 'debt',
            name: 'Debt Funds & FDs',
            amount: portfolio.investments[0]?.amount * 0.3 || 100000,
            percentage: 20,
            expected_return: 7
        });

        // Add gold component
        portfolio.investments.push({
            type: 'gold',
            name: 'Gold (SGBs/ETFs)',
            amount: portfolio.investments[0]?.amount * 0.1 || 50000,
            percentage: 10,
            expected_return: 8
        });

        portfolio.total_value = portfolio.investments.reduce((sum, inv) => sum + inv.amount, 0);
        portfolio.expected_return = this.calculateWeightedReturn(portfolio.investments);
        portfolio.risk_score = this.calculateRiskScore(portfolio.investments);

        return portfolio;
    }

    calculateWeightedReturn(investments) {
        let totalWeight = 0;
        let weightedReturn = 0;

        investments.forEach(inv => {
            const weight = inv.percentage / 100;
            weightedReturn += inv.expected_return * weight;
            totalWeight += weight;
        });

        return totalWeight > 0 ? weightedReturn / totalWeight * 100 : 0;
    }

    calculateRiskScore(investments) {
        const riskWeights = {
            equity: 8,
            debt: 3,
            gold: 5,
            real_estate: 6,
            international: 7
        };

        let riskScore = 0;
        investments.forEach(inv => {
            const weight = inv.percentage / 100;
            riskScore += (riskWeights[inv.type] || 5) * weight;
        });

        return Math.round(riskScore);
    }

    renderDashboard() {
        this.updateSummaryCards();
        this.renderAllocationChart();
        this.renderGrowthChart();
        this.renderGoals();
        this.generateAIRecommendations();
    }

    updateSummaryCards() {
        document.querySelector('.total-value').textContent = `₹${this.formatCurrency(this.portfolioData.total_value)}`;
        document.querySelector('.monthly-sip').textContent = `₹${this.formatCurrency(this.portfolioData.monthly_sip)}`;
        document.querySelector('.expected-returns').textContent = `${this.portfolioData.expected_return.toFixed(1)}%`;
        document.querySelector('.risk-score').textContent = `${this.portfolioData.risk_score}/10`;
    }

    renderAllocationChart() {
        const ctx = document.getElementById('allocation-chart').getContext('2d');
        
        if (this.charts.allocation) {
            this.charts.allocation.destroy();
        }

        const data = {
            labels: this.portfolioData.investments.map(inv => inv.name),
            datasets: [{
                data: this.portfolioData.investments.map(inv => inv.percentage),
                backgroundColor: this.portfolioData.investments.map(inv => this.colors[inv.type] || '#999'),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        };

        this.charts.allocation = new Chart(ctx, {
            type: 'doughnut',
            data: data,
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    renderGrowthChart() {
        const ctx = document.getElementById('growth-chart').getContext('2d');
        
        if (this.charts.growth) {
            this.charts.growth.destroy();
        }

        // Generate 10-year projection data
        const years = Array.from({length: 11}, (_, i) => i);
        const monthlyInvestment = this.portfolioData.monthly_sip;
        const annualReturn = this.portfolioData.expected_return / 100;
        
        const projectedValues = years.map(year => {
            if (year === 0) return 0;
            // SIP future value calculation
            const months = year * 12;
            const monthlyReturn = annualReturn / 12;
            return monthlyInvestment * ((Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn) * (1 + monthlyReturn);
        });

        this.charts.growth = new Chart(ctx, {
            type: 'line',
            data: {
                labels: years.map(y => y === 0 ? 'Now' : `${y} Year${y > 1 ? 's' : ''}`),
                datasets: [{
                    label: 'Portfolio Value',
                    data: projectedValues,
                    borderColor: '#5a67d8',
                    backgroundColor: 'rgba(90, 103, 216, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 100000).toFixed(1) + 'L';
                            }
                        }
                    }
                }
            }
        });
    }

    renderGoals() {
        const goalsContainer = document.getElementById('goals-list');
        
        // Sample goals based on typical Indian financial goals
        const sampleGoals = [
            {
                name: 'Emergency Fund',
                target: 500000,
                current: this.portfolioData.total_value * 0.1,
                timeline: '1 year'
            },
            {
                name: 'House Down Payment',
                target: 2000000,
                current: this.portfolioData.total_value * 0.3,
                timeline: '7 years'
            },
            {
                name: 'Child Education',
                target: 2500000,
                current: this.portfolioData.total_value * 0.2,
                timeline: '15 years'
            },
            {
                name: 'Retirement Fund',
                target: 10000000,
                current: this.portfolioData.total_value * 0.6,
                timeline: '25 years'
            }
        ];

        goalsContainer.innerHTML = sampleGoals.map(goal => {
            const progress = Math.min((goal.current / goal.target) * 100, 100);
            return `
                <div class="goal-item">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                        <strong>${goal.name}</strong>
                        <span>${goal.timeline}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
                        <span>₹${this.formatCurrency(goal.current)} / ₹${this.formatCurrency(goal.target)}</span>
                        <span>${progress.toFixed(1)}%</span>
                    </div>
                    <div class="goal-progress">
                        <div class="goal-progress-fill" style="width: ${progress}%"></div>
                    </div>
                </div>
            `;
        }).join('');
    }

    generateAIRecommendations() {
        const recommendations = [];
        const riskScore = this.portfolioData.risk_score;
        const totalValue = this.portfolioData.total_value;
        const expectedReturn = this.portfolioData.expected_return;

        // Risk-based recommendations
        if (riskScore < 4) {
            recommendations.push({
                type: 'Low Risk Alert',
                message: 'Your portfolio is very conservative. Consider adding 10-20% equity exposure for better long-term returns.',
                action: 'Add equity mutual funds'
            });
        } else if (riskScore > 7) {
            recommendations.push({
                type: 'High Risk Alert', 
                message: 'Your portfolio has high volatility. Consider rebalancing with debt funds for stability.',
                action: 'Increase debt allocation to 20-30%'
            });
        }

        // Amount-based recommendations
        if (totalValue < 100000) {
            recommendations.push({
                type: 'Wealth Building',
                message: 'Start building your emergency fund first. Aim for 6 months of expenses in liquid funds.',
                action: 'Increase monthly SIP by ₹2,000'
            });
        }

        // Return optimization
        if (expectedReturn < 10) {
            recommendations.push({
                type: 'Return Enhancement',
                message: 'Your expected returns are below market average. Consider index funds for better returns.',
                action: 'Switch to Nifty 50 index funds'
            });
        }

        // Tax optimization
        recommendations.push({
            type: 'Tax Optimization',
            message: 'Maximize your 80C deduction with ELSS funds for tax savings + equity returns.',
            action: 'Invest ₹1.5L in ELSS funds'
        });

        // Render recommendations
        const container = document.getElementById('ai-recommendations');
        container.innerHTML = recommendations.map(rec => `
            <div class="recommendation-item">
                <strong>${rec.type}:</strong> ${rec.message}
                <br><small style="color: #666; margin-top: 5px; display: inline-block;">
                    💡 Action: ${rec.action}
                </small>
            </div>
        `).join('');
    }

    showDashboard(investmentData = null) {
        if (investmentData) {
            this.updatePortfolio(investmentData);
        }
        document.getElementById('portfolio-dashboard').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeDashboard() {
        document.getElementById('portfolio-dashboard').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    formatCurrency(amount) {
        if (amount >= 10000000) {
            return (amount / 10000000).toFixed(2) + ' Cr';
        } else if (amount >= 100000) {
            return (amount / 100000).toFixed(1) + ' L';
        } else if (amount >= 1000) {
            return (amount / 1000).toFixed(0) + 'K';
        }
        return amount.toLocaleString('en-IN');
    }
}

// Initialize portfolio visualizer
const portfolioViz = new PortfolioVisualizer();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioVisualizer;
}