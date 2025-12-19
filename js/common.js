// 공통 JavaScript 기능 - ESG 웹사이트

// GNB 스크롤 숨김/표시 기능
let lastScrollTop = 0;
const gnb = document.querySelector('.gnb');

window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // 아래로 스크롤
        gnb.classList.add('hidden');
    } else {
        // 위로 스크롤
        gnb.classList.remove('hidden');
    }
    
    lastScrollTop = scrollTop;
});

// 모바일 메뉴 토글
const gnbToggle = document.querySelector('.gnb-toggle');
const gnbMenu = document.querySelector('.gnb-menu');

if (gnbToggle) {
    gnbToggle.addEventListener('click', function() {
        gnbMenu.classList.toggle('active');
    });
}

// 드롭다운 메뉴 클릭 토글
const menuTrigger = document.querySelector('.menu-trigger');
const dropdownMenu = document.querySelector('.dropdown-menu');
const closeDropdown = document.querySelector('.close-dropdown');

if (menuTrigger && dropdownMenu) {
    menuTrigger.addEventListener('click', function(e) {
        e.preventDefault();
        dropdownMenu.classList.toggle('show');
    });
}

if (closeDropdown) {
    closeDropdown.addEventListener('click', function(e) {
        e.preventDefault();
        if (dropdownMenu) {
            dropdownMenu.classList.remove('show');
        }
    });
}

// 현재 페이지 활성화 표시
const currentPath = window.location.pathname;
const menuLinks = document.querySelectorAll('.gnb-menu a');

menuLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (currentPath.includes(linkPath) && linkPath !== '/') {
        link.classList.add('active');
    }
});

// 즐겨찾기 기능
class FavoriteManager {
    constructor() {
        this.storageKey = 'esg_favorites';
        this.favorites = this.loadFavorites();
    }

    loadFavorites() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    }

    saveFavorites() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.favorites));
    }

    isFavorite(itemId) {
        return this.favorites.some(fav => fav.id === itemId);
    }

    addFavorite(item) {
        if (!this.isFavorite(item.id)) {
            this.favorites.push({
                id: item.id,
                title: item.title,
                category: item.category,
                url: item.url,
                timestamp: new Date().toISOString()
            });
            this.saveFavorites();
            return true;
        }
        return false;
    }

    removeFavorite(itemId) {
        this.favorites = this.favorites.filter(fav => fav.id !== itemId);
        this.saveFavorites();
    }

    toggleFavorite(item) {
        if (this.isFavorite(item.id)) {
            this.removeFavorite(item.id);
            return false;
        } else {
            this.addFavorite(item);
            return true;
        }
    }

    getFavorites() {
        return this.favorites;
    }
}

const favoriteManager = new FavoriteManager();

// 즐겨찾기 버튼 이벤트 설정
function initializeFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(btn => {
        const itemId = btn.getAttribute('data-id');
        const itemTitle = btn.getAttribute('data-title');
        const itemCategory = btn.getAttribute('data-category');
        const itemUrl = btn.getAttribute('data-url');
        
        // 초기 상태 설정
        if (favoriteManager.isFavorite(itemId)) {
            btn.classList.add('active');
        }
        
        // 클릭 이벤트
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const item = {
                id: itemId,
                title: itemTitle,
                category: itemCategory,
                url: itemUrl
            };
            
            const isFavorited = favoriteManager.toggleFavorite(item);
            
            if (isFavorited) {
                btn.classList.add('active');
                showNotification('즐겨찾기에 추가되었습니다.');
            } else {
                btn.classList.remove('active');
                showNotification('즐겨찾기에서 제거되었습니다.');
            }
        });
    });
}

// 알림 표시
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--secondary-color);
        color: var(--primary-color);
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 스무스 스크롤
function smoothScrollTo(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 스무스 스크롤 링크 처리
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            smoothScrollTo(href);
        }
    });
});

// 로그인 상태 확인
class AuthManager {
    constructor() {
        this.storageKey = 'esg_user';
    }

    isLoggedIn() {
        return localStorage.getItem(this.storageKey) !== null;
    }

    login(userData) {
        localStorage.setItem(this.storageKey, JSON.stringify(userData));
    }

    logout() {
        localStorage.removeItem(this.storageKey);
        const currentPath = window.location.pathname;
        if (currentPath.includes('/pages/')) {
            window.location.href = '../../index.html';
        } else {
            window.location.href = './index.html';
        }
    }

    getUser() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : null;
    }

    requireLogin() {
        if (!this.isLoggedIn()) {
            alert('로그인이 필요합니다.');
            // 현재 페이지의 위치에 따라 상대 경로 조정
            const currentPath = window.location.pathname;
            if (currentPath.includes('/pages/')) {
                window.location.href = './login.html';
            } else {
                window.location.href = '/pages/mypage/login.html';
            }
            return false;
        }
        return true;
    }
}

const authManager = new AuthManager();

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeFavoriteButtons();
    
    // 로그아웃 버튼 이벤트
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('로그아웃 하시겠습니까?')) {
                authManager.logout();
            }
        });
    }
});

// 애니메이션 스타일 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
