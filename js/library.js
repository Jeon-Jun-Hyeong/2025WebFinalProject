// 자료실 JavaScript

class LibraryManager {
    constructor() {
        this.allResources = [];
        this.filteredResources = [];
        this.currentCategory = 'all';
        this.currentFilters = {
            scale: 'all',
            industry: 'all'
        };
        this.searchQuery = '';
        
        this.init();
    }

    init() {
        this.loadResources();
        this.setupEventListeners();
        this.renderResources();
    }

    loadResources() {
        try {
            // mockdata.js에서 데이터 가져오기
            this.allResources = MOCK_DATA.library || [];
            this.filteredResources = [...this.allResources];
            console.log('Loaded resources:', this.allResources.length);
        } catch (error) {
            console.error('데이터 로딩 실패:', error);
            this.showError();
        }
    }

    setupEventListeners() {
        // 검색 입력 (상단 검색바)
        const topSearchInput = document.querySelector('.top-search-input');
        const searchIconBtn = document.querySelector('#search-icon-btn');
        
        if (topSearchInput) {
            topSearchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase();
                this.filterResources();
            });

            // Enter 키로 검색
            topSearchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.searchQuery = e.target.value.toLowerCase();
                    this.filterResources();
                }
            });
        }

        // 돋보기 아이콘 클릭 시 검색
        if (searchIconBtn && topSearchInput) {
            searchIconBtn.addEventListener('click', () => {
                this.searchQuery = topSearchInput.value.toLowerCase();
                this.filterResources();
            });
        }

        // 카테고리 필터
        const categoryBtns = document.querySelectorAll('[data-category]');
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentCategory = btn.getAttribute('data-category');
                this.filterResources();
            });
        });

        // 규모별 필터
        const scaleBtns = document.querySelectorAll('[data-scale]');
        scaleBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                scaleBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilters.scale = btn.getAttribute('data-scale');
                this.filterResources();
            });
        });

        // 산업별 필터
        const industryBtns = document.querySelectorAll('[data-industry]');
        industryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                industryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilters.industry = btn.getAttribute('data-industry');
                this.filterResources();
            });
        });
    }

    filterResources() {
        this.filteredResources = this.allResources.filter(resource => {
            // 카테고리 필터
            if (this.currentCategory !== 'all' && resource.category !== this.currentCategory) {
                return false;
            }

            // 규모별 필터
            if (this.currentFilters.scale !== 'all' && resource.scale !== this.currentFilters.scale) {
                return false;
            }

            // 산업별 필터
            if (this.currentFilters.industry !== 'all' && resource.industry !== this.currentFilters.industry) {
                return false;
            }

            // 검색어 필터
            if (this.searchQuery) {
                const searchableText = `${resource.title} ${resource.description} ${resource.tags?.join(' ')}`.toLowerCase();
                if (!searchableText.includes(this.searchQuery)) {
                    return false;
                }
            }

            return true;
        });

        this.renderResources();
    }

    renderResources() {
        const container = document.querySelector('.resources-grid');
        console.log('Rendering resources:', this.filteredResources.length); // 디버깅용
        if (!container) return;

        if (this.filteredResources.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <h3>검색 결과가 없습니다</h3>
                    <p>다른 검색어나 필터를 사용해보세요.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = this.filteredResources.map(resource => `
            <div class="card resource-card" onclick="location.href='./detail.html?id=${resource.id}'" style="cursor: pointer;">
                <button class="favorite-btn" 
                        data-id="${resource.id}" 
                        data-title="${resource.title}" 
                        data-category="${resource.category}" 
                        data-url="${window.location.pathname}"
                        onclick="event.stopPropagation();"></button>
                <span class="resource-category">${this.getCategoryName(resource.category)}</span>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>
                ${resource.tags ? `
                    <div class="resource-tags">
                        ${resource.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
                <div class="resource-meta">
                    <div class="resource-source">
                        출처: <a href="${resource.sourceUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation();">${resource.source}</a>
                    </div>
                </div>
            </div>
        `).join('');

        // 즐겨찾기 버튼 재초기화
        initializeFavoriteButtons();
    }

    getCategoryName(category) {
        const names = {
            'company': '기업 정보',
            'statistics': '통계 정보',
            'legal': '법률 정보'
        };
        return names[category] || category;
    }

    showError() {
        const container = document.querySelector('.resources-grid');
        if (container) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">⚠️</div>
                    <h3>데이터 로딩 실패</h3>
                    <p>데이터를 불러오는 중 오류가 발생했습니다.</p>
                </div>
            `;
        }
    }
}

// 페이지 로드 시 초기화
let libraryManager = null;

document.addEventListener('DOMContentLoaded', function() {
    libraryManager = new LibraryManager();
});
