# ESG 모아 - ESG 경영 웹사이트

순수 HTML, CSS, JavaScript로 제작한 ESG(환경·사회·지배구조) 경영 정보 제공 및 진단 웹사이트입니다.

## 📋 프로젝트 개요

- **프로젝트명**: ESG 모아
- **제작 기간**: 2025년 11월
- **기술 스택**: HTML5, CSS3, JavaScript (ES6+)
- **특징**: 프레임워크 없이 순수 바닐라 자바스크립트로 구현

## 🎯 주요 기능

### 1. 홈페이지 (ESG 소개)
- **히어로 섹션**: 메인 타이틀과 CTA
- **ESG 3요소 카드**: Environment, Social, Governance 설명
- **자동 슬라이더**: 5초마다 자동 전환되는 콘텐츠 슬라이더
- **최신 뉴스**: ESG 관련 뉴스 및 주요 페이지 링크

### 2. 자료실
- **2단 레이아웃**: 사이드바 + 메인 콘텐츠
- **검색 기능**: 실시간 검색 필터링
- **다중 필터**: 카테고리별, 규모별, 산업별 필터
- **자료 카테고리**:
  - 기업 정보 (규모별/산업별)
  - 통계 정보
  - 법률 정보
- **즐겨찾기**: 관심 자료 저장 기능

### 3. 자가 진단 도구
- **10개 문항**: E, S, G 각 영역별 진단
- **진행률 표시**: 실시간 진행 상황 표시
- **시각화된 결과**: 
  - 레이더 차트 (Canvas API)
  - 영역별 점수 카드
- **맞춤형 피드백**: 진단 결과 기반 개선 권장사항
- **결과 저장**: localStorage에 진단 기록 보관

### 4. 마이페이지
- **로그인 시스템**: 간단한 로컬 인증
- **진단 기록**: 과거 진단 결과 조회
- **관심 콘텐츠**: 즐겨찾기한 자료 관리
- **로그인 보호**: 로그인 필수 페이지

### 5. 공통 기능
- **반응형 GNB**: 스크롤 시 숨김 처리
- **모바일 햄버거 메뉴**: 모바일 환경 대응
- **즐겨찾기 시스템**: localStorage 기반
- **스무스 스크롤**: 부드러운 페이지 이동
- **알림 시스템**: 사용자 액션 피드백

## 📁 파일 구조

```
2025WebFinalProject/
├── index.html                 # 홈페이지
├── css/
│   ├── common.css            # 공통 스타일 (GNB, 푸터 등)
│   ├── home.css              # 홈페이지 스타일
│   ├── library.css           # 자료실 스타일
│   ├── diagnosis.css         # 진단 도구 스타일
│   └── mypage.css            # 마이페이지 스타일
├── js/
│   ├── common.js             # 공통 기능 (GNB, 즐겨찾기, 인증)
│   ├── home.js               # 홈페이지 슬라이더
│   ├── library.js            # 자료실 검색/필터
│   ├── diagnosis.js          # 진단 도구 및 차트
│   └── mypage.js             # 마이페이지 관리
├── pages/
│   ├── library/
│   │   └── index.html        # 자료실 메인
│   ├── diagnosis/
│   │   ├── start.html        # 진단 시작
│   │   ├── survey.html       # 설문 페이지
│   │   └── result.html       # 결과 페이지
│   └── mypage/
│       ├── login.html        # 로그인
│       └── index.html        # 마이페이지
├── data/
│   └── mockdata.json         # 자료 및 설문 데이터
└── images/                   # 이미지 파일 (필요시 추가)
```

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary Color**: `#FFE4A3` (베이지 옐로우)
- **Secondary Color**: `#2E3D86` (네이비 블루)
- **Text Color**: `#2E3D86`

### 타이포그래피
- **Font Family**: Noto Sans KR, Arial, sans-serif
- **제목**: 700 (Bold)
- **본문**: 400 (Regular)
- **강조**: 500 (Medium)

### 레이아웃
- **최대 너비**: 1280px
- **Border Radius**: 20px (모서리 둥근 사각형)
- **간격**: 2rem 기본

## 💻 반응형 디자인

### 브레이크포인트
- **모바일**: 360px ~ 767px
- **태블릿**: 768px ~ 1023px
- **데스크톱**: 1024px ~ 1279px
- **대형 데스크톱**: 1280px 이상

### 주요 반응형 처리
- 모바일: 1단 레이아웃, 햄버거 메뉴
- 태블릿: 2단 레이아웃
- 데스크톱: 3단 레이아웃

## 🚀 실행 방법

1. **파일 다운로드**
   ```
   프로젝트 폴더를 로컬에 다운로드
   ```

2. **웹 브라우저로 실행**
   ```
   index.html 파일을 브라우저에서 열기
   ```

3. **로컬 서버 실행 (권장)**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server)
   npx http-server
   ```

4. **브라우저 접속**
   ```
   http://localhost:8000
   ```

## 🔧 주요 기술 구현

### 1. 슬라이더 (home.js)
- 자동 재생 (5초 간격)
- 키보드 네비게이션 (← →)
- 터치 스와이프 지원
- 마우스 호버 시 일시 정지

### 2. 검색/필터 (library.js)
- 실시간 검색
- 다중 필터 조합
- 동적 콘텐츠 렌더링

### 3. 진단 도구 (diagnosis.js)
- 단계별 설문 진행
- Canvas API를 이용한 레이더 차트
- localStorage 기반 결과 저장

### 4. 인증 시스템 (common.js)
- AuthManager 클래스
- localStorage 기반 세션 관리
- 페이지 접근 제어

### 5. 즐겨찾기 (common.js)
- FavoriteManager 클래스
- localStorage 데이터 영속화
- 전역 상태 관리

## 🌐 브라우저 호환성

- ✅ Chrome (최신 2개 버전)
- ✅ Firefox (최신 2개 버전)
- ✅ Safari (최신 2개 버전)
- ✅ Edge (최신 2개 버전)

## 📊 데이터 구조

### mockdata.json 구조
```json
{
  "library": [
    {
      "id": "string",
      "category": "company|statistics|legal",
      "title": "string",
      "description": "string",
      "scale": "large|medium|small|all",
      "industry": "manufacturing|it|finance|energy|retail",
      "tags": ["string"],
      "source": "string",
      "sourceUrl": "string"
    }
  ],
  "survey": {
    "questions": [
      {
        "id": number,
        "category": "environment|social|governance",
        "question": "string",
        "type": "radio",
        "options": [
          {
            "value": number,
            "text": "string"
          }
        ]
      }
    ]
  }
}
```

## 📝 주요 요구사항 충족

✅ 순수 HTML, CSS, JavaScript로 제작  
✅ 각 페이지별, 각 기술별 별개 파일 구분  
✅ 모든 파일 경로 상대경로 사용  
✅ GNB/푸터 모든 페이지 포함  
✅ 모서리 둥근 사각형 디자인  
✅ 지정된 색상 팔레트 사용  
✅ 즐겨찾기 기능 구현  
✅ 반응형 디자인 (360px~, 1280px~)  
✅ 검색 및 필터링 기능  
✅ 차트/그래프 시각화  
✅ 로그인 시스템  

## 🔍 개선 가능 사항

- 실제 백엔드 API 연동
- 더 다양한 차트 유형
- 소셜 로그인 연동
- 결과 공유 기능
- PWA 지원
- 다국어 지원

## 👤 개발자

- **프로젝트**: ESG 모아
- **목적**: 웹프로그래밍 최종 프로젝트
- **연도**: 2025

## 📄 라이센스

교육용 프로젝트로 제작되었습니다.

---

**ESG 모아와 함께 지속 가능한 미래를 만들어가세요! 🌱**
