// 진단 도구 JavaScript

class DiagnosisManager {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.init();
    }

    async init() {
        await this.loadQuestions();
        if (this.questions.length > 0) {
            this.renderCurrentQuestion();
            this.updateProgress();
        } else {
            this.showError();
        }
    }

    async loadQuestions() {
        try {
            // 먼저 fetch로 시도
            const response = await fetch('../../data/mockdata.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            if (data && data.survey && data.survey.questions && Array.isArray(data.survey.questions)) {
                this.questions = data.survey.questions;
                console.log('설문 데이터 로딩 성공:', this.questions.length, '개 문항');
            } else {
                throw new Error('설문 데이터 형식이 올바르지 않습니다.');
            }
        } catch (error) {
            console.error('설문 데이터 로딩 실패:', error);
            console.log('fallback 데이터 사용 시도...');
            // fallback: 내장 데이터 사용
            this.loadFallbackQuestions();
        }
    }

    loadFallbackQuestions() {
        // 로컬에서 직접 실행할 경우를 위한 fallback 데이터
        this.questions = [
            {
                id: 1,
                category: "environment",
                question: "귀사는 온실가스 배출량을 측정하고 관리하고 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "체계적으로 측정하고 감축 목표를 설정하여 관리" },
                    { value: 4, text: "측정하고 있으나 감축 목표는 미설정" },
                    { value: 3, text: "일부 측정하고 있음" },
                    { value: 2, text: "측정 계획은 있으나 아직 시행하지 않음" },
                    { value: 1, text: "측정하지 않음" }
                ]
            },
            {
                id: 2,
                category: "environment",
                question: "재생 에너지 사용 비율은 어느 정도입니까?",
                type: "radio",
                options: [
                    { value: 5, text: "전체 에너지의 50% 이상" },
                    { value: 4, text: "30~50%" },
                    { value: 3, text: "10~30%" },
                    { value: 2, text: "10% 미만" },
                    { value: 1, text: "사용하지 않음" }
                ]
            },
            {
                id: 3,
                category: "environment",
                question: "폐기물 재활용 및 자원 순환 시스템을 운영하고 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "체계적인 자원 순환 시스템 운영" },
                    { value: 4, text: "재활용 프로그램 운영 중" },
                    { value: 3, text: "기본적인 분리수거 실시" },
                    { value: 2, text: "계획 수립 중" },
                    { value: 1, text: "별도 시스템 없음" }
                ]
            },
            {
                id: 4,
                category: "social",
                question: "임직원의 인권과 다양성을 존중하는 정책이 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "명문화된 정책이 있고 적극 실행" },
                    { value: 4, text: "정책은 있으나 실행 초기 단계" },
                    { value: 3, text: "정책 수립 중" },
                    { value: 2, text: "검토 중" },
                    { value: 1, text: "별도 정책 없음" }
                ]
            },
            {
                id: 5,
                category: "social",
                question: "안전한 근무 환경 조성을 위한 활동을 하고 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "체계적인 안전관리 시스템 운영" },
                    { value: 4, text: "정기적인 안전교육 실시" },
                    { value: 3, text: "기본적인 안전장비 제공" },
                    { value: 2, text: "법적 의무사항만 준수" },
                    { value: 1, text: "별도 활동 없음" }
                ]
            },
            {
                id: 6,
                category: "social",
                question: "지역사회 공헌 활동을 하고 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "정기적이고 체계적인 활동" },
                    { value: 4, text: "연간 계획에 따른 활동" },
                    { value: 3, text: "비정기적 활동" },
                    { value: 2, text: "일회성 활동" },
                    { value: 1, text: "활동하지 않음" }
                ]
            },
            {
                id: 7,
                category: "governance",
                question: "이사회의 독립성이 확보되어 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "사외이사 과반수 이상" },
                    { value: 4, text: "사외이사 3분의 1 이상" },
                    { value: 3, text: "사외이사 일부 있음" },
                    { value: 2, text: "사외이사 선임 계획 있음" },
                    { value: 1, text: "사외이사 없음" }
                ]
            },
            {
                id: 8,
                category: "governance",
                question: "윤리경영 및 준법 시스템이 구축되어 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "체계적인 시스템과 정기 교육" },
                    { value: 4, text: "기본 시스템 운영 중" },
                    { value: 3, text: "윤리규정 보유" },
                    { value: 2, text: "규정 수립 중" },
                    { value: 1, text: "별도 시스템 없음" }
                ]
            },
            {
                id: 9,
                category: "governance",
                question: "ESG 정보를 투명하게 공시하고 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "정기적인 ESG 보고서 발간" },
                    { value: 4, text: "연간 보고서에 ESG 정보 포함" },
                    { value: 3, text: "홈페이지에 일부 공개" },
                    { value: 2, text: "공개 준비 중" },
                    { value: 1, text: "별도 공개 없음" }
                ]
            },
            {
                id: 10,
                category: "governance",
                question: "리스크 관리 체계가 구축되어 있습니까?",
                type: "radio",
                options: [
                    { value: 5, text: "통합 리스크 관리 시스템 운영" },
                    { value: 4, text: "주요 리스크 관리 프로세스 있음" },
                    { value: 3, text: "기본적인 관리 체계" },
                    { value: 2, text: "체계 구축 중" },
                    { value: 1, text: "별도 체계 없음" }
                ]
            }
        ];
        
        if (this.questions.length > 0) {
            console.log('Fallback 데이터 로딩 성공:', this.questions.length, '개 문항');
        } else {
            this.showError();
        }
    }

    showError() {
        const container = document.querySelector('.survey-content');
        if (container) {
            container.innerHTML = `
                <div style="text-align: center; padding: 3rem;">
                    <p style="color: #e74c3c; font-size: 1.2rem; margin-bottom: 1rem;">⚠️ 설문 데이터를 불러오는데 실패했습니다.</p>
                    <p style="color: #666;">잠시 후 다시 시도해주세요.</p>
                    <button onclick="location.reload()" class="btn" style="margin-top: 1rem;">다시 시도</button>
                </div>
            `;
        }
    }

    renderCurrentQuestion() {
        const container = document.querySelector('.survey-content');
        if (!container) return;

        if (!this.questions || this.questions.length === 0) {
            this.showError();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];
        if (!question) {
            this.showError();
            return;
        }

        container.innerHTML = `
            <div class="question-card">
                <span class="question-number">문항 ${this.currentQuestionIndex + 1} / ${this.questions.length}</span>
                <h2 class="question-text">${question.question}</h2>
                <div class="options-list">
                    ${question.options.map((option, index) => `
                        <label class="option-label ${this.answers[question.id] === option.value ? 'selected' : ''}">
                            <input type="radio" 
                                   name="question-${question.id}" 
                                   value="${option.value}"
                                   ${this.answers[question.id] === option.value ? 'checked' : ''}>
                            <span>${option.text}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;

        // 라디오 버튼 이벤트
        container.querySelectorAll('input[type="radio"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.answers[question.id] = parseInt(e.target.value);
                // 선택 효과
                container.querySelectorAll('.option-label').forEach(label => {
                    label.classList.remove('selected');
                });
                e.target.closest('.option-label').classList.add('selected');
            });
        });
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        const progressBar = document.querySelector('.progress-bar');
        const progressText = document.querySelector('.progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        if (progressText) {
            progressText.textContent = `${this.currentQuestionIndex + 1} / ${this.questions.length} 문항`;
        }
    }

    nextQuestion() {
        if (!this.answers[this.questions[this.currentQuestionIndex].id]) {
            alert('답변을 선택해주세요.');
            return;
        }

        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.renderCurrentQuestion();
            this.updateProgress();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            this.submitSurvey();
        }
    }

    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.renderCurrentQuestion();
            this.updateProgress();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    submitSurvey() {
        const results = this.calculateResults();
        
        // localStorage에 결과 저장
        const resultData = {
            timestamp: new Date().toISOString(),
            answers: this.answers,
            results: results
        };
        
        // 기존 진단 기록에 추가
        const history = JSON.parse(localStorage.getItem('esg_diagnosis_history') || '[]');
        history.unshift(resultData);
        localStorage.setItem('esg_diagnosis_history', JSON.stringify(history));
        
        // 최신 결과 저장
        localStorage.setItem('esg_latest_result', JSON.stringify(resultData));
        
        // 결과 페이지로 이동
        window.location.href = './result.html';
    }

    calculateResults() {
        const categoryScores = {
            environment: [],
            social: [],
            governance: []
        };

        this.questions.forEach(question => {
            const answer = this.answers[question.id];
            if (answer) {
                categoryScores[question.category].push(answer);
            }
        });

        const results = {};
        for (const [category, scores] of Object.entries(categoryScores)) {
            const total = scores.reduce((sum, score) => sum + score, 0);
            const average = total / scores.length;
            const percentage = (average / 5) * 100;
            
            results[category] = {
                average: average.toFixed(1),
                percentage: percentage.toFixed(0),
                total: total,
                count: scores.length
            };
        }

        // 전체 점수
        const allScores = Object.values(categoryScores).flat();
        const totalAverage = allScores.reduce((sum, score) => sum + score, 0) / allScores.length;
        results.overall = {
            average: totalAverage.toFixed(1),
            percentage: ((totalAverage / 5) * 100).toFixed(0)
        };

        return results;
    }
}

// 결과 페이지 관리
class ResultManager {
    constructor() {
        this.resultData = null;
        this.init();
    }

    init() {
        this.loadResult();
        this.displayResult();
        this.drawCharts();
    }

    loadResult() {
        const data = localStorage.getItem('esg_latest_result');
        if (data) {
            this.resultData = JSON.parse(data);
        } else {
            alert('진단 결과가 없습니다.');
            window.location.href = './start.html';
        }
    }

    displayResult() {
        if (!this.resultData) return;

        const { results } = this.resultData;

        // 전체 점수
        document.querySelector('.result-summary').textContent = 
            `전체 ESG 점수: ${results.overall.percentage}점`;

        // 카테고리별 점수
        const categories = {
            environment: { name: 'Environment', icon: '🌍' },
            social: { name: 'Social', icon: '👥' },
            governance: { name: 'Governance', icon: '⚖️' }
        };

        const scoresContainer = document.querySelector('.category-scores');
        if (scoresContainer) {
            scoresContainer.innerHTML = Object.keys(categories).map(key => `
                <div class="score-card">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">${categories[key].icon}</div>
                    <h3>${categories[key].name}</h3>
                    <div class="score-value">${results[key].percentage}</div>
                    <div class="score-label">점 / 100점</div>
                </div>
            `).join('');
        }

        // 권장사항
        this.displayRecommendations(results);
    }

    displayRecommendations(results) {
        const recommendations = this.generateRecommendations(results);
        const container = document.querySelector('.recommendations');
        
        if (container) {
            container.innerHTML = `
                <h2>개선 권장사항</h2>
                ${recommendations.map(rec => `
                    <div class="recommendation-item">
                        <h4>${rec.title}</h4>
                        <p>${rec.description}</p>
                    </div>
                `).join('')}
            `;
        }
    }

    generateRecommendations(results) {
        const recommendations = [];
        
        if (results.environment.percentage < 60) {
            recommendations.push({
                title: '환경 (Environment) 영역 개선',
                description: '온실가스 배출량 측정 시스템 도입과 재생 에너지 사용 확대를 권장합니다.'
            });
        }
        
        if (results.social.percentage < 60) {
            recommendations.push({
                title: '사회 (Social) 영역 개선',
                description: '임직원 인권 정책 수립과 안전한 근무 환경 조성이 필요합니다.'
            });
        }
        
        if (results.governance.percentage < 60) {
            recommendations.push({
                title: '지배구조 (Governance) 영역 개선',
                description: '이사회 독립성 강화와 ESG 정보 공시 체계 마련을 권장합니다.'
            });
        }

        if (recommendations.length === 0) {
            recommendations.push({
                title: '우수한 ESG 경영 수준',
                description: '전 영역에서 양호한 수준을 보이고 있습니다. 지속적인 개선을 통해 더욱 발전시켜 나가세요.'
            });
        }

        return recommendations;
    }

    drawCharts() {
        if (!this.resultData) return;

        const { results } = this.resultData;
        
        // 레이더 차트 그리기
        this.drawRadarChart(results);
    }

    drawRadarChart(results) {
        const canvas = document.getElementById('radarChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 40;

        // 배경 원 그리기
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 5; i > 0; i--) {
            ctx.beginPath();
            ctx.arc(centerX, centerY, (radius / 5) * i, 0, 2 * Math.PI);
            ctx.strokeStyle = '#e0e0e0';
            ctx.stroke();
        }

        // 축 그리기
        const categories = ['Environment', 'Social', 'Governance'];
        const angles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

        ctx.strokeStyle = '#ccc';
        ctx.beginPath();
        angles.forEach(angle => {
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(
                centerX + radius * Math.cos(angle - Math.PI / 2),
                centerY + radius * Math.sin(angle - Math.PI / 2)
            );
        });
        ctx.stroke();

        // 레이블
        ctx.fillStyle = '#2E3D86';
        ctx.font = 'bold 14px Arial';
        ctx.textAlign = 'center';
        categories.forEach((category, index) => {
            const angle = angles[index];
            const labelRadius = radius + 30;
            const x = centerX + labelRadius * Math.cos(angle - Math.PI / 2);
            const y = centerY + labelRadius * Math.sin(angle - Math.PI / 2);
            ctx.fillText(category, x, y);
        });

        // 데이터 그리기
        const values = [
            results.environment.percentage / 100,
            results.social.percentage / 100,
            results.governance.percentage / 100
        ];

        ctx.beginPath();
        values.forEach((value, index) => {
            const angle = angles[index];
            const r = radius * value;
            const x = centerX + r * Math.cos(angle - Math.PI / 2);
            const y = centerY + r * Math.sin(angle - Math.PI / 2);
            
            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(46, 61, 134, 0.3)';
        ctx.fill();
        ctx.strokeStyle = '#2E3D86';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 설문 페이지
    if (document.querySelector('.survey-page')) {
        const manager = new DiagnosisManager();
        
        document.getElementById('prevBtn')?.addEventListener('click', () => {
            manager.prevQuestion();
        });
        
        document.getElementById('nextBtn')?.addEventListener('click', () => {
            manager.nextQuestion();
        });
    }

    // 결과 페이지
    if (document.querySelector('.result-page')) {
        new ResultManager();
    }
});
