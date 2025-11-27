// Financial Health Score System
// Comprehensive evaluation of user's financial wellness with personalized recommendations

class FinancialHealthScore {
    constructor() {
        this.scoreComponents = {
            emergency_fund: { weight: 20, maxScore: 100 },
            debt_to_income: { weight: 25, maxScore: 100 },
            investment_rate: { weight: 20, maxScore: 100 },
            insurance_coverage: { weight: 15, maxScore: 100 },
            diversification: { weight: 10, maxScore: 100 },
            goal_progress: { weight: 10, maxScore: 100 }
        };
        this.totalWeightage = 100;
        this.initializeHealthDashboard();
    }

    initializeHealthDashboard() {
        if (!document.getElementById('health-score-modal')) {
            const modalHTML = `
                <div id="health-score-modal" class="health-modal" style="display: none;">
                    <div class="health-modal-content">
                        <div class="health-header">
                            <h2>💚 Financial Health Score</h2>
                            <button class="close-health" onclick="healthScorer.closeHealthDashboard()">&times;</button>
                        </div>
                        
                        <div class="health-score-display">
                            <div class="score-circle">
                                <svg width="200" height="200" viewBox="0 0 200 200">
                                    <circle cx="100" cy="100" r="85" fill="none" stroke="#e2e8f0" stroke-width="10"/>
                                    <circle id="score-progress" cx="100" cy="100" r="85" fill="none" stroke="#48bb78" 
                                            stroke-width="10" stroke-linecap="round" 
                                            stroke-dasharray="534" stroke-dashoffset="534"
                                            style="transform: rotate(-90deg); transform-origin: 100px 100px;"/>
                                    <text x="100" y="90" text-anchor="middle" class="score-number">0</text>
                                    <text x="100" y="115" text-anchor="middle" class="score-label">Poor</text>
                                </svg>
                            </div>
                            <div class="score-interpretation">
                                <div class="score-range excellent">90-100: Excellent</div>
                                <div class="score-range good">70-89: Good</div>
                                <div class="score-range fair">50-69: Fair</div>
                                <div class="score-range poor">0-49: Needs Improvement</div>
                            </div>
                        </div>

                        <div class="health-breakdown">
                            <h3>Score Breakdown</h3>
                            <div class="component-scores">
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Emergency Fund</span>
                                        <span class="component-score">0/20</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill emergency-fund" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                                
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Debt Management</span>
                                        <span class="component-score">0/25</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill debt-management" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                                
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Investment Rate</span>
                                        <span class="component-score">0/20</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill investment-rate" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                                
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Insurance Coverage</span>
                                        <span class="component-score">0/15</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill insurance-coverage" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                                
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Diversification</span>
                                        <span class="component-score">0/10</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill diversification" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                                
                                <div class="component-item">
                                    <div class="component-header">
                                        <span class="component-name">Goal Progress</span>
                                        <span class="component-score">0/10</span>
                                    </div>
                                    <div class="component-bar">
                                        <div class="component-fill goal-progress" style="width: 0%"></div>
                                    </div>
                                    <div class="component-feedback"></div>
                                </div>
                            </div>
                        </div>

                        <div class="action-plan">
                            <h3>🎯 Personalized Action Plan</h3>
                            <div id="action-items"></div>
                        </div>

                        <div class="health-tips">
                            <h3>💡 Quick Wins</h3>
                            <div id="quick-wins"></div>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            this.addHealthStyles();
        }
    }

    addHealthStyles() {
        const styles = `
            <style>
                .health-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    background: rgba(0,0,0,0.8);
                    z-index: 10001;
                    overflow-y: auto;
                    padding: 20px;
                }

                .health-modal-content {
                    background: white;
                    max-width: 900px;
                    margin: 0 auto;
                    border-radius: 15px;
                    overflow: hidden;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
                }

                .health-header {
                    background: linear-gradient(135deg, #48bb78 0%, #38a169 100%);
                    color: white;
                    padding: 20px 30px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .close-health {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    opacity: 0.8;
                    transition: opacity 0.3s;
                }

                .close-health:hover {
                    opacity: 1;
                }

                .health-score-display {
                    padding: 40px 30px;
                    text-align: center;
                    background: #f8f9fa;
                    display: flex;
                    align-items: center;
                    justify-content: space-around;
                    flex-wrap: wrap;
                }

                .score-circle {
                    position: relative;
                }

                .score-number {
                    font-size: 36px;
                    font-weight: bold;
                    fill: #2d3748;
                }

                .score-label {
                    font-size: 18px;
                    fill: #718096;
                }

                .score-interpretation {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .score-range {
                    padding: 8px 16px;
                    border-radius: 20px;
                    font-weight: 500;
                    font-size: 14px;
                }

                .score-range.excellent { background: #c6f6d5; color: #22543d; }
                .score-range.good { background: #bee3f8; color: #2a4365; }
                .score-range.fair { background: #feebc8; color: #744210; }
                .score-range.poor { background: #fed7d7; color: #742a2a; }

                .health-breakdown {
                    padding: 30px;
                }

                .health-breakdown h3 {
                    margin-bottom: 25px;
                    color: #2d3748;
                    font-size: 22px;
                }

                .component-scores {
                    display: flex;
                    flex-direction: column;
                    gap: 20px;
                }

                .component-item {
                    background: #f8f9fa;
                    padding: 20px;
                    border-radius: 10px;
                    border-left: 4px solid #e2e8f0;
                    transition: all 0.3s;
                }

                .component-item:hover {
                    transform: translateX(5px);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }

                .component-header {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 10px;
                    font-weight: 600;
                }

                .component-bar {
                    height: 8px;
                    background: #e2e8f0;
                    border-radius: 4px;
                    overflow: hidden;
                    margin-bottom: 10px;
                }

                .component-fill {
                    height: 100%;
                    transition: width 1s ease-out;
                }

                .component-fill.emergency-fund { background: #48bb78; }
                .component-fill.debt-management { background: #3182ce; }
                .component-fill.investment-rate { background: #e53e3e; }
                .component-fill.insurance-coverage { background: #d69e2e; }
                .component-fill.diversification { background: #805ad5; }
                .component-fill.goal-progress { background: #38a169; }

                .component-feedback {
                    font-size: 14px;
                    color: #718096;
                    margin-top: 8px;
                }

                .action-plan, .health-tips {
                    padding: 30px;
                    border-top: 1px solid #e2e8f0;
                }

                .action-plan h3, .health-tips h3 {
                    margin-bottom: 20px;
                    color: #2d3748;
                }

                .action-item, .tip-item {
                    background: #fff5f5;
                    border-left: 4px solid #e53e3e;
                    padding: 15px;
                    margin: 10px 0;
                    border-radius: 8px;
                }

                .tip-item {
                    background: #f0fff4;
                    border-left-color: #48bb78;
                }

                .priority-high { border-left-color: #e53e3e; background: #fff5f5; }
                .priority-medium { border-left-color: #d69e2e; background: #fffbf0; }
                .priority-low { border-left-color: #48bb78; background: #f0fff4; }

                @media (max-width: 768px) {
                    .health-score-display {
                        flex-direction: column;
                        gap: 30px;
                    }
                    
                    .score-interpretation {
                        width: 100%;
                    }
                }
            </style>
        `;
        document.head.insertAdjacentHTML('beforeend', styles);
    }

    calculateHealthScore(financialData) {
        const scores = {};
        let totalScore = 0;

        // 1. Emergency Fund Score (20%)
        const emergencyFundScore = this.calculateEmergencyFundScore(financialData);
        scores.emergency_fund = emergencyFundScore;
        totalScore += (emergencyFundScore.score / 100) * this.scoreComponents.emergency_fund.weight;

        // 2. Debt Management Score (25%)
        const debtScore = this.calculateDebtScore(financialData);
        scores.debt_management = debtScore;
        totalScore += (debtScore.score / 100) * this.scoreComponents.debt_to_income.weight;

        // 3. Investment Rate Score (20%)
        const investmentScore = this.calculateInvestmentScore(financialData);
        scores.investment_rate = investmentScore;
        totalScore += (investmentScore.score / 100) * this.scoreComponents.investment_rate.weight;

        // 4. Insurance Coverage Score (15%)
        const insuranceScore = this.calculateInsuranceScore(financialData);
        scores.insurance_coverage = insuranceScore;
        totalScore += (insuranceScore.score / 100) * this.scoreComponents.insurance_coverage.weight;

        // 5. Diversification Score (10%)
        const diversificationScore = this.calculateDiversificationScore(financialData);
        scores.diversification = diversificationScore;
        totalScore += (diversificationScore.score / 100) * this.scoreComponents.diversification.weight;

        // 6. Goal Progress Score (10%)
        const goalScore = this.calculateGoalScore(financialData);
        scores.goal_progress = goalScore;
        totalScore += (goalScore.score / 100) * this.scoreComponents.goal_progress.weight;

        return {
            totalScore: Math.round(totalScore),
            componentScores: scores,
            interpretation: this.getScoreInterpretation(Math.round(totalScore)),
            actionPlan: this.generateActionPlan(scores, financialData),
            quickWins: this.generateQuickWins(scores)
        };
    }

    calculateEmergencyFundScore(data) {
        const monthlyExpenses = data.monthlyExpenses || 30000;
        const emergencyFund = data.emergencyFund || 0;
        const requiredFund = monthlyExpenses * 6; // 6 months of expenses
        
        const ratio = Math.min(emergencyFund / requiredFund, 1);
        let score = ratio * 100;
        
        let feedback = '';
        if (ratio >= 1) {
            feedback = '✅ Excellent! You have 6+ months of expenses saved.';
        } else if (ratio >= 0.5) {
            feedback = '🟡 Good progress. Try to reach 6 months of expenses.';
        } else if (ratio >= 0.25) {
            feedback = '🟠 Building up. Focus on increasing your emergency fund.';
        } else {
            feedback = '🔴 Critical: Build emergency fund immediately (start with ₹50,000).';
        }

        return {
            score: Math.round(score),
            feedback: feedback,
            current: emergencyFund,
            target: requiredFund,
            percentage: ratio * 100
        };
    }

    calculateDebtScore(data) {
        const monthlyIncome = data.monthlyIncome || 50000;
        const totalEMIs = data.totalEMIs || 0;
        const creditCardDebt = data.creditCardDebt || 0;
        
        // Calculate debt-to-income ratio
        const debtToIncomeRatio = (totalEMIs + (creditCardDebt * 0.03)) / monthlyIncome;
        
        let score = 100;
        if (debtToIncomeRatio <= 0.2) {
            score = 100;
        } else if (debtToIncomeRatio <= 0.3) {
            score = 80;
        } else if (debtToIncomeRatio <= 0.4) {
            score = 60;
        } else if (debtToIncomeRatio <= 0.5) {
            score = 40;
        } else {
            score = 20;
        }

        let feedback = '';
        if (debtToIncomeRatio <= 0.2) {
            feedback = '✅ Excellent debt management! EMIs are well under control.';
        } else if (debtToIncomeRatio <= 0.3) {
            feedback = '🟡 Good debt levels. Monitor and avoid taking more debt.';
        } else if (debtToIncomeRatio <= 0.4) {
            feedback = '🟠 High debt burden. Focus on prepayment of high-interest loans.';
        } else {
            feedback = '🔴 Critical debt situation. Immediate debt restructuring needed.';
        }

        return {
            score: score,
            feedback: feedback,
            debtToIncomeRatio: (debtToIncomeRatio * 100).toFixed(1),
            totalEMIs: totalEMIs,
            recommendedMax: monthlyIncome * 0.4
        };
    }

    calculateInvestmentScore(data) {
        const monthlyIncome = data.monthlyIncome || 50000;
        const monthlyInvestments = data.monthlyInvestments || 0;
        const investmentRate = monthlyInvestments / monthlyIncome;
        
        let score = 0;
        if (investmentRate >= 0.3) {
            score = 100;
        } else if (investmentRate >= 0.2) {
            score = 80;
        } else if (investmentRate >= 0.15) {
            score = 60;
        } else if (investmentRate >= 0.1) {
            score = 40;
        } else if (investmentRate > 0) {
            score = 20;
        } else {
            score = 0;
        }

        let feedback = '';
        if (investmentRate >= 0.2) {
            feedback = '✅ Excellent savings rate! You\'re building wealth effectively.';
        } else if (investmentRate >= 0.15) {
            feedback = '🟡 Good savings habit. Try to increase to 20% of income.';
        } else if (investmentRate >= 0.1) {
            feedback = '🟠 Moderate savings. Aim for 15-20% of income in investments.';
        } else if (investmentRate > 0) {
            feedback = '🔴 Low investment rate. Start with at least 10% of income.';
        } else {
            feedback = '🔴 No investments detected. Start immediately with ₹1,000 SIP.';
        }

        return {
            score: score,
            feedback: feedback,
            currentRate: (investmentRate * 100).toFixed(1),
            monthlyInvestments: monthlyInvestments,
            recommendedAmount: monthlyIncome * 0.2
        };
    }

    calculateInsuranceScore(data) {
        const annualIncome = (data.monthlyIncome || 50000) * 12;
        const lifeCover = data.lifeCover || 0;
        const healthCover = data.healthCover || 0;
        
        // Life insurance should be 10-15x annual income
        const requiredLifeCover = annualIncome * 12;
        const lifeCoverRatio = Math.min(lifeCover / requiredLifeCover, 1);
        
        // Health insurance should be minimum ₹10 lakhs
        const requiredHealthCover = 1000000;
        const healthCoverRatio = Math.min(healthCover / requiredHealthCover, 1);
        
        const totalScore = (lifeCoverRatio * 60) + (healthCoverRatio * 40);
        
        let feedback = '';
        if (totalScore >= 80) {
            feedback = '✅ Great insurance coverage! You\'re well protected.';
        } else if (totalScore >= 60) {
            feedback = '🟡 Good coverage. Consider increasing health insurance to ₹25L.';
        } else if (totalScore >= 30) {
            feedback = '🟠 Basic coverage exists. Increase both life and health insurance.';
        } else {
            feedback = '🔴 Inadequate coverage. Get term life + ₹10L health insurance immediately.';
        }

        return {
            score: Math.round(totalScore),
            feedback: feedback,
            lifeCover: lifeCover,
            healthCover: healthCover,
            requiredLifeCover: requiredLifeCover,
            requiredHealthCover: requiredHealthCover
        };
    }

    calculateDiversificationScore(data) {
        const investments = data.investments || [];
        
        if (investments.length === 0) {
            return {
                score: 0,
                feedback: '🔴 No investments detected. Start with equity mutual funds.',
                assetClasses: 0
            };
        }

        const assetClasses = new Set(investments.map(inv => inv.type)).size;
        let score = Math.min(assetClasses * 25, 100);

        let feedback = '';
        if (assetClasses >= 4) {
            feedback = '✅ Well diversified across multiple asset classes.';
        } else if (assetClasses >= 3) {
            feedback = '🟡 Good diversification. Consider adding international exposure.';
        } else if (assetClasses >= 2) {
            feedback = '🟠 Basic diversification. Add debt/gold to balance portfolio.';
        } else {
            feedback = '🔴 Poor diversification. Don\'t put all money in one asset class.';
        }

        return {
            score: score,
            feedback: feedback,
            assetClasses: assetClasses,
            investments: investments.length
        };
    }

    calculateGoalScore(data) {
        const goals = data.goals || [];
        
        if (goals.length === 0) {
            return {
                score: 0,
                feedback: '🔴 No financial goals set. Define clear objectives.',
                goalsCount: 0
            };
        }

        const avgProgress = goals.reduce((sum, goal) => 
            sum + Math.min(goal.progress || 0, 100), 0) / goals.length;
        
        let score = avgProgress;
        
        let feedback = '';
        if (avgProgress >= 70) {
            feedback = '✅ Great progress on financial goals!';
        } else if (avgProgress >= 50) {
            feedback = '🟡 Good goal tracking. Stay consistent with investments.';
        } else if (avgProgress >= 25) {
            feedback = '🟠 Some progress made. Increase SIP amounts for faster achievement.';
        } else {
            feedback = '🔴 Goals set but low progress. Review and adjust investment strategy.';
        }

        return {
            score: Math.round(score),
            feedback: feedback,
            goalsCount: goals.length,
            avgProgress: avgProgress.toFixed(1)
        };
    }

    getScoreInterpretation(score) {
        if (score >= 90) {
            return {
                label: 'Excellent',
                color: '#48bb78',
                description: 'Outstanding financial health! You\'re on track for long-term financial success.'
            };
        } else if (score >= 70) {
            return {
                label: 'Good',
                color: '#3182ce',
                description: 'Good financial foundation. A few improvements will make it excellent.'
            };
        } else if (score >= 50) {
            return {
                label: 'Fair',
                color: '#d69e2e',
                description: 'Decent financial health but needs focused improvements.'
            };
        } else {
            return {
                label: 'Needs Improvement',
                color: '#e53e3e',
                description: 'Requires immediate attention to build financial stability.'
            };
        }
    }

    generateActionPlan(scores, data) {
        const actions = [];
        
        // Priority 1: Critical issues
        if (scores.emergency_fund.score < 50) {
            actions.push({
                priority: 'high',
                title: 'Build Emergency Fund',
                description: `Save ₹${Math.round((scores.emergency_fund.target - scores.emergency_fund.current) / 1000)}K more for 6-month expenses buffer.`,
                timeframe: '6 months',
                impact: 'High'
            });
        }

        if (scores.debt_management.score < 60) {
            actions.push({
                priority: 'high',
                title: 'Reduce Debt Burden',
                description: 'Prepay high-interest loans. Consider debt consolidation if EMI > 40% of income.',
                timeframe: '12 months',
                impact: 'High'
            });
        }

        // Priority 2: Growth focused
        if (scores.investment_rate.score < 70) {
            actions.push({
                priority: 'medium',
                title: 'Increase Investment Rate',
                description: `Target ₹${Math.round(scores.investment_rate.recommendedAmount)}K monthly investments (20% of income).`,
                timeframe: '3 months',
                impact: 'High'
            });
        }

        if (scores.insurance_coverage.score < 70) {
            actions.push({
                priority: 'medium',
                title: 'Adequate Insurance Coverage',
                description: 'Get term life insurance + ₹25L health insurance for family protection.',
                timeframe: '1 month',
                impact: 'Medium'
            });
        }

        // Priority 3: Optimization
        if (scores.diversification.score < 70) {
            actions.push({
                priority: 'low',
                title: 'Portfolio Diversification',
                description: 'Add international funds and REITs to reduce concentration risk.',
                timeframe: '6 months',
                impact: 'Medium'
            });
        }

        return actions;
    }

    generateQuickWins(scores) {
        const tips = [];

        if (scores.investment_rate.score < 50) {
            tips.push('Start a ₹500 SIP today in Nifty 50 index fund - takes just 10 minutes online!');
        }

        if (scores.emergency_fund.score < 30) {
            tips.push('Open a high-yield savings account and automate ₹5000/month transfer.');
        }

        if (scores.insurance_coverage.score < 50) {
            tips.push('Get quotes for term insurance online - ₹1 crore cover costs only ₹8-12K/year.');
        }

        tips.push('Use UPI for all expenses and track spending with apps like ET Money or Walnut.');
        tips.push('Set up auto-pay for all SIPs and avoid missed investment opportunities.');

        return tips;
    }

    showHealthDashboard(financialData) {
        const healthResult = this.calculateHealthScore(financialData);
        this.renderHealthScore(healthResult);
        document.getElementById('health-score-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeHealthDashboard() {
        document.getElementById('health-score-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    renderHealthScore(result) {
        // Animate the main score circle
        const scoreCircle = document.getElementById('score-progress');
        const scoreText = document.querySelector('.score-number');
        const scoreLabel = document.querySelector('.score-label');
        
        const circumference = 2 * Math.PI * 85; // radius = 85
        const offset = circumference - (result.totalScore / 100) * circumference;
        
        setTimeout(() => {
            scoreCircle.style.strokeDashoffset = offset;
            scoreCircle.style.stroke = result.interpretation.color;
        }, 500);

        // Animate score number
        this.animateNumber(scoreText, 0, result.totalScore, 2000);
        scoreLabel.textContent = result.interpretation.label;

        // Render component scores
        this.renderComponentScores(result.componentScores);

        // Render action plan
        this.renderActionPlan(result.actionPlan);

        // Render quick wins
        this.renderQuickWins(result.quickWins);
    }

    renderComponentScores(scores) {
        const components = Object.keys(scores);
        
        components.forEach((component, index) => {
            const scoreData = scores[component];
            const componentItem = document.querySelectorAll('.component-item')[index];
            
            if (componentItem) {
                const scoreSpan = componentItem.querySelector('.component-score');
                const fillBar = componentItem.querySelector('.component-fill');
                const feedback = componentItem.querySelector('.component-feedback');
                
                // Update score text
                const maxPoints = this.scoreComponents[component === 'debt_management' ? 'debt_to_income' : component]?.weight || 10;
                const earnedPoints = Math.round((scoreData.score / 100) * maxPoints);
                scoreSpan.textContent = `${earnedPoints}/${maxPoints}`;
                
                // Animate progress bar
                setTimeout(() => {
                    fillBar.style.width = scoreData.score + '%';
                }, 1000 + (index * 200));
                
                // Update feedback
                feedback.textContent = scoreData.feedback;
            }
        });
    }

    renderActionPlan(actions) {
        const container = document.getElementById('action-items');
        container.innerHTML = actions.map(action => `
            <div class="action-item priority-${action.priority}">
                <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                    <strong>${action.title}</strong>
                    <span style="font-size: 12px; color: #666;">${action.timeframe}</span>
                </div>
                <div style="margin-bottom: 8px;">${action.description}</div>
                <div style="font-size: 12px; color: #666;">Impact: ${action.impact}</div>
            </div>
        `).join('');
    }

    renderQuickWins(tips) {
        const container = document.getElementById('quick-wins');
        container.innerHTML = tips.map(tip => `
            <div class="tip-item">💡 ${tip}</div>
        `).join('');
    }

    animateNumber(element, start, end, duration) {
        const startTime = performance.now();
        const range = end - start;
        
        function updateNumber(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.round(start + (range * progress));
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            }
        }
        
        requestAnimationFrame(updateNumber);
    }

    // Sample data generator for testing
    generateSampleData() {
        return {
            monthlyIncome: 60000,
            monthlyExpenses: 35000,
            emergencyFund: 150000,
            totalEMIs: 18000,
            creditCardDebt: 25000,
            monthlyInvestments: 12000,
            lifeCover: 5000000,
            healthCover: 1500000,
            investments: [
                { type: 'equity', amount: 200000 },
                { type: 'debt', amount: 100000 },
                { type: 'gold', amount: 50000 }
            ],
            goals: [
                { name: 'House', target: 2000000, progress: 45 },
                { name: 'Retirement', target: 10000000, progress: 25 }
            ]
        };
    }
}

// Initialize health scorer
const healthScorer = new FinancialHealthScore();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FinancialHealthScore;
}