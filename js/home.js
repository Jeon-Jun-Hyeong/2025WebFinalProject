// 홈페이지 JavaScript

// 슬라이더 기능
class Slider {
    constructor() {
        this.currentSlide = 0;
        this.slides = document.querySelectorAll('.slide');
        this.totalSlides = this.slides.length;
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.currentSlideSpan = document.querySelector('.current-slide');
        this.autoPlayInterval = null;
        
        this.init();
    }

    init() {
        // 버튼 이벤트
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // 점 네비게이션 이벤트
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // 자동 재생 시작 (5초 간격)
        this.startAutoPlay();

        // 마우스 호버 시 자동 재생 일시 정지
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
            sliderContainer.addEventListener('mouseleave', () => this.startAutoPlay());
        }
    }

    showSlide(index) {
        // 슬라이드 숨기기
        this.slides.forEach(slide => {
            slide.classList.remove('active');
        });

        // 점 비활성화
        this.dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // 현재 슬라이드 표시
        this.slides[index].classList.add('active');
        this.dots[index].classList.add('active');

        // 페이지네이션 업데이트
        if (this.currentSlideSpan) {
            this.currentSlideSpan.textContent = index + 1;
        }
    }

    nextSlide() {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
        this.showSlide(this.currentSlide);
    }

    prevSlide() {
        this.currentSlide = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
        this.showSlide(this.currentSlide);
    }

    goToSlide(index) {
        this.currentSlide = index;
        this.showSlide(this.currentSlide);
    }

    startAutoPlay() {
        this.stopAutoPlay(); // 기존 인터벌 제거
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000); // 5초마다 자동 전환
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// 페이지 로드 시 슬라이더 초기화
let slider = null;

document.addEventListener('DOMContentLoaded', function() {
    // 슬라이더 초기화
    if (document.querySelector('.slider-container')) {
        slider = new Slider();
    }

    // 스무스 스크롤 개선
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // 카드 애니메이션
    observeElements();
});

// Intersection Observer를 사용한 스크롤 애니메이션
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 관찰할 요소들
    const cards = document.querySelectorAll('.card, .esg-card, .news-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animationDelay = `${index * 0.1}s`;
        observer.observe(card);
    });
}

// 키보드 네비게이션 추가
document.addEventListener('keydown', function(e) {
    if (!slider) return;

    if (e.key === 'ArrowLeft') {
        slider.prevSlide();
    } else if (e.key === 'ArrowRight') {
        slider.nextSlide();
    }
});

// 터치 스와이프 기능 추가
let touchStartX = 0;
let touchEndX = 0;

const sliderContainer = document.querySelector('.slider-container');
if (sliderContainer) {
    sliderContainer.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderContainer.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    if (!slider) return;

    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // 왼쪽으로 스와이프 (다음 슬라이드)
            slider.nextSlide();
        } else {
            // 오른쪽으로 스와이프 (이전 슬라이드)
            slider.prevSlide();
        }
    }
}

// 날짜 업데이트 기능
function updateClickDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    const dateString = `${year}.${month}.${day}`;
    return dateString;
}

// 각 링크에 클릭 이벤트 추가
const libraryLink = document.getElementById('library-link');
const diagnosisLink = document.getElementById('diagnosis-link');
const mypageLink = document.getElementById('mypage-link');

if (libraryLink) {
    libraryLink.addEventListener('click', function() {
        const date = updateClickDate();
        localStorage.setItem('libraryClickDate', date);
    });
}

if (diagnosisLink) {
    diagnosisLink.addEventListener('click', function() {
        const date = updateClickDate();
        localStorage.setItem('diagnosisClickDate', date);
    });
}

if (mypageLink) {
    mypageLink.addEventListener('click', function() {
        const date = updateClickDate();
        localStorage.setItem('mypageClickDate', date);
    });
}

// 페이지 로드 시 저장된 날짜 표시
window.addEventListener('DOMContentLoaded', function() {
    const libraryDate = localStorage.getItem('libraryClickDate');
    const diagnosisDate = localStorage.getItem('diagnosisClickDate');
    const mypageDate = localStorage.getItem('mypageClickDate');

    if (libraryDate) {
        const libraryDateElement = document.getElementById('library-date');
        if (libraryDateElement) {
            libraryDateElement.textContent = libraryDate;
        }
    }

    if (diagnosisDate) {
        const diagnosisDateElement = document.getElementById('diagnosis-date');
        if (diagnosisDateElement) {
            diagnosisDateElement.textContent = diagnosisDate;
        }
    }

    if (mypageDate) {
        const mypageDateElement = document.getElementById('mypage-date');
        if (mypageDateElement) {
            mypageDateElement.textContent = mypageDate;
        }
    }
});

