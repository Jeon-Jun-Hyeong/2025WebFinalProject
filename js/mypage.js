// 마이페이지 JavaScript

// 로그인 처리
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // 입력 값 검증
    if (!email) {
        alert('이메일을 입력해주세요.');
        document.getElementById('email').focus();
        return;
    }
    
    if (!password) {
        alert('비밀번호를 입력해주세요.');
        document.getElementById('password').focus();
        return;
    }
    
    // 이메일 형식 간단 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('올바른 이메일 형식을 입력해주세요.');
        document.getElementById('email').focus();
        return;
    }
    
    // 비밀번호 길이 검증
    if (password.length < 4) {
        alert('비밀번호는 최소 4자 이상이어야 합니다.');
        document.getElementById('password').focus();
        return;
    }
    
    // 사용자 데이터 생성
    const userData = {
        email: email,
        name: email.split('@')[0],
        loginTime: new Date().toISOString()
    };
    
    // 로그인 성공 처리
    authManager.login(userData);
    
    // 성공 메시지 표시
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.textContent = '로그인 중...';
        loginBtn.disabled = true;
    }
    
    // 짧은 지연 후 마이페이지로 이동
    setTimeout(() => {
        window.location.href = './index.html';
    }, 500);
});

// 마이페이지 메인
class MyPageManager {
    constructor() {
        this.init();
    }

    init() {
        // 로그인 체크
        if (!authManager.requireLogin()) {
            return;
        }

        this.displayUserInfo();
        this.loadDiagnosisHistory();
        this.loadFavorites();
    }

    displayUserInfo() {
        const user = authManager.getUser();
        const userInfoContainer = document.querySelector('.user-info');
        
        if (userInfoContainer && user) {
            userInfoContainer.innerHTML = `
                <h1>${user.name}님, 환영합니다!</h1>
                <p>${user.email}</p>
            `;
        }
    }

    loadDiagnosisHistory() {
        const history = JSON.parse(localStorage.getItem('esg_diagnosis_history') || '[]');
        const container = document.querySelector('.history-list');
        
        if (!container) return;

        if (history.length === 0) {
            container.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">📊</div>
                    <p>아직 진단 기록이 없습니다.</p>
                    <a href="../diagnosis/start.html" class="btn" style="margin-top: 1rem;">진단 시작하기</a>
                </div>
            `;
            return;
        }

        container.innerHTML = history.slice(0, 5).map((record, index) => {
            const date = new Date(record.timestamp);
            const dateStr = `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
            
            return `
                <div class="history-item" onclick="viewDiagnosisResult(${index})">
                    <div class="history-date">${dateStr}</div>
                    <div class="history-score">전체 점수: ${record.results.overall.percentage}점</div>
                    <div style="font-size: 0.9rem; color: #666; margin-top: 0.5rem;">
                        E: ${record.results.environment.percentage}점 | 
                        S: ${record.results.social.percentage}점 | 
                        G: ${record.results.governance.percentage}점
                    </div>
                </div>
            `;
        }).join('');
    }

    loadFavorites() {
        const favorites = favoriteManager.getFavorites();
        const container = document.querySelector('.favorites-list');
        
        if (!container) return;

        if (favorites.length === 0) {
            container.innerHTML = `
                <div class="empty-message">
                    <div class="empty-message-icon">⭐</div>
                    <p>즐겨찾기한 콘텐츠가 없습니다.</p>
                    <a href="../library/index.html" class="btn" style="margin-top: 1rem;">자료실 둘러보기</a>
                </div>
            `;
            return;
        }

        container.innerHTML = favorites.map(fav => `
            <div class="favorite-item">
                <span class="favorite-category">${fav.category}</span>
                <h3>${fav.title}</h3>
                <div class="favorite-actions">
                    <button onclick="goToFavorite('${fav.url}')">보기</button>
                    <button onclick="removeFavoriteItem('${fav.id}')" style="background-color: #999;">제거</button>
                </div>
            </div>
        `).join('');
    }
}

// 진단 결과 보기
function viewDiagnosisResult(index) {
    const history = JSON.parse(localStorage.getItem('esg_diagnosis_history') || '[]');
    if (history[index]) {
        localStorage.setItem('esg_latest_result', JSON.stringify(history[index]));
        window.location.href = '../diagnosis/result.html';
    }
}

// 즐겨찾기 항목으로 이동
function goToFavorite(url) {
    window.location.href = url;
}

// 즐겨찾기 제거
function removeFavoriteItem(itemId) {
    if (confirm('즐겨찾기에서 제거하시겠습니까?')) {
        favoriteManager.removeFavorite(itemId);
        // 페이지 새로고침
        window.location.reload();
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    // 마이페이지 메인
    if (document.querySelector('.mypage-content')) {
        new MyPageManager();
    }
});
