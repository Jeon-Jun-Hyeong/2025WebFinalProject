// Mock Data
const MOCK_DATA = {
  "library": [
    {
      "id": "company-1",
      "category": "company",
      "title": "삼성전자 ESG 경영 사례",
      "description": "삼성전자의 지속가능경영 보고서를 통해 본 환경, 사회, 지배구조 개선 활동과 성과를 분석합니다.",
      "scale": "large",
      "industry": "it",
      "tags": ["대기업", "IT", "지속가능경영"],
      "source": "삼성전자",
      "sourceUrl": "https://www.samsung.com"
    },
    {
      "id": "company-2",
      "category": "company",
      "title": "현대자동차 친환경 전략",
      "description": "전기차 및 수소차 개발을 통한 탄소중립 달성 전략과 친환경 제조 프로세스를 소개합니다.",
      "scale": "large",
      "industry": "manufacturing",
      "tags": ["대기업", "제조", "친환경"],
      "source": "현대자동차",
      "sourceUrl": "https://www.hyundai.com"
    },
    {
      "id": "company-3",
      "category": "company",
      "title": "네이버 사회적 책임 활동",
      "description": "디지털 포용과 사회적 가치 창출을 위한 네이버의 다양한 CSR 활동을 살펴봅니다.",
      "scale": "large",
      "industry": "it",
      "tags": ["대기업", "IT", "사회공헌"],
      "source": "네이버",
      "sourceUrl": "https://www.navercorp.com"
    },
    {
      "id": "company-4",
      "category": "company",
      "title": "SK하이닉스 ESG 등급 향상 전략",
      "description": "글로벌 ESG 평가에서 높은 점수를 받기 위한 SK하이닉스의 체계적인 관리 시스템을 분석합니다.",
      "scale": "large",
      "industry": "it",
      "tags": ["대기업", "IT", "ESG평가"],
      "source": "SK하이닉스",
      "sourceUrl": "https://www.skhynix.com"
    },
    {
      "id": "statistics-1",
      "category": "statistics",
      "title": "2024 ESG 투자 규모 현황",
      "description": "국내외 ESG 투자 규모와 증가 추세를 데이터로 분석한 통계 자료입니다.",
      "scale": "all",
      "industry": "finance",
      "tags": ["통계", "투자", "금융"],
      "source": "한국거래소",
      "sourceUrl": "https://www.krx.co.kr"
    },
    {
      "id": "statistics-2",
      "category": "statistics",
      "title": "산업별 탄소 배출량 통계",
      "description": "주요 산업별 온실가스 배출 현황과 감축 목표 달성률을 정리한 통계입니다.",
      "scale": "all",
      "industry": "energy",
      "tags": ["통계", "탄소배출", "환경"],
      "source": "환경부",
      "sourceUrl": "https://www.me.go.kr"
    },
    {
      "id": "statistics-3",
      "category": "statistics",
      "title": "기업 지배구조 개선 지표",
      "description": "국내 상장기업의 지배구조 투명성 및 이사회 독립성 통계 데이터입니다.",
      "scale": "all",
      "industry": "finance",
      "tags": ["통계", "지배구조", "투명성"],
      "source": "금융감독원",
      "sourceUrl": "https://www.fss.or.kr"
    },
    {
      "id": "legal-1",
      "category": "legal",
      "title": "ESG 공시 의무화 법안",
      "description": "2025년부터 시행되는 ESG 정보 공시 의무화 법안의 주요 내용과 적용 대상을 설명합니다.",
      "scale": "all",
      "industry": "all",
      "tags": ["법률", "공시", "규제"],
      "source": "금융위원회",
      "sourceUrl": "https://www.fsc.go.kr"
    },
    {
      "id": "legal-2",
      "category": "legal",
      "title": "탄소중립기본법 해설",
      "description": "2050 탄소중립 목표 달성을 위한 법적 기반과 기업의 의무사항을 정리합니다.",
      "scale": "all",
      "industry": "all",
      "tags": ["법률", "탄소중립", "환경규제"],
      "source": "환경부",
      "sourceUrl": "https://www.me.go.kr"
    },
    {
      "id": "legal-3",
      "category": "legal",
      "title": "중대재해처벌법과 ESG",
      "description": "중대재해처벌법이 기업의 ESG 경영에 미치는 영향과 대응 방안을 분석합니다.",
      "scale": "all",
      "industry": "all",
      "tags": ["법률", "안전", "사회책임"],
      "source": "고용노동부",
      "sourceUrl": "https://www.moel.go.kr"
    },
    {
      "id": "company-5",
      "category": "company",
      "title": "LG에너지솔루션 배터리 재활용",
      "description": "전기차 배터리의 친환경 재활용 기술과 순환경제 구축을 위한 LG에너지솔루션의 혁신적인 접근방식을 소개합니다.",
      "scale": "large",
      "industry": "energy",
      "tags": ["대기업", "에너지", "재활용", "순환경제"],
      "source": "LG에너지솔루션",
      "sourceUrl": "https://www.lgensol.com"
    },
    {
      "id": "company-6",
      "category": "company",
      "title": "카카오 디지털 접근성 향상",
      "description": "장애인과 고령층을 위한 디지털 서비스 접근성 개선과 포용적 기술 개발 사례를 다룹니다.",
      "scale": "large",
      "industry": "it",
      "tags": ["대기업", "IT", "접근성", "사회공헌"],
      "source": "카카오",
      "sourceUrl": "https://www.kakaocorp.com"
    },
    {
      "id": "company-7",
      "category": "company",
      "title": "포스코 그린수소 생산",
      "description": "철강 산업의 탄소중립 실현을 위한 그린수소 생산 기술과 수소환원제철 프로젝트를 소개합니다.",
      "scale": "large",
      "industry": "manufacturing",
      "tags": ["대기업", "제조", "수소", "탄소중립"],
      "source": "포스코",
      "sourceUrl": "https://www.posco.co.kr"
    },
    {
      "id": "company-8",
      "category": "company",
      "title": "KB금융그룹 ESG 금융",
      "description": "ESG 채권 발행과 지속가능금융 상품 개발을 통한 책임투자 활성화 사례를 분석합니다.",
      "scale": "large",
      "industry": "finance",
      "tags": ["대기업", "금융", "ESG채권", "책임투자"],
      "source": "KB금융그룹",
      "sourceUrl": "https://www.kbfg.com"
    },
    {
      "id": "company-9",
      "category": "company",
      "title": "롯데케미칼 바이오플라스틱",
      "description": "석유화학 기업의 친환경 전환 전략으로 바이오 기반 플라스틱 개발과 재활용 기술을 소개합니다.",
      "scale": "large",
      "industry": "manufacturing",
      "tags": ["대기업", "제조", "바이오플라스틱", "친환경"],
      "source": "롯데케미칼",
      "sourceUrl": "https://www.lottechem.com"
    },
    {
      "id": "company-10",
      "category": "company",
      "title": "CJ제일제당 식품 안전경영",
      "description": "식품 안전관리 시스템과 지속가능한 원료 조달을 통한 책임있는 식품 생산 체계를 다룹니다.",
      "scale": "large",
      "industry": "manufacturing",
      "tags": ["대기업", "제조", "식품안전", "지속가능성"],
      "source": "CJ제일제당",
      "sourceUrl": "https://www.cj.co.kr"
    },
    {
      "id": "company-11",
      "category": "company",
      "title": "한화솔루션 태양광 에너지",
      "description": "재생에너지 확대를 위한 태양광 모듈 제조와 글로벌 신재생에너지 사업 전략을 소개합니다.",
      "scale": "large",
      "industry": "energy",
      "tags": ["대기업", "에너지", "태양광", "재생에너지"],
      "source": "한화솔루션",
      "sourceUrl": "https://www.hanwha-solutions.com"
    },
    {
      "id": "company-12",
      "category": "company",
      "title": "신한금융그룹 기후금융",
      "description": "기후변화 대응을 위한 녹색금융 상품과 탄소중립 포트폴리오 전환 전략을 분석합니다.",
      "scale": "large",
      "industry": "finance",
      "tags": ["대기업", "금융", "기후금융", "녹색금융"],
      "source": "신한금융그룹",
      "sourceUrl": "https://www.shinhangroup.com"
    },
    {
      "id": "company-13",
      "category": "company",
      "title": "쿠팡 물류센터 안전관리",
      "description": "물류 근로자의 안전과 복지 향상을 위한 스마트 안전관리 시스템과 근무환경 개선 사례입니다.",
      "scale": "large",
      "industry": "retail",
      "tags": ["대기업", "유통", "안전관리", "근로환경"],
      "source": "쿠팡",
      "sourceUrl": "https://www.coupang.com"
    },
    {
      "id": "company-14",
      "category": "company",
      "title": "배달의민족 친환경 배달",
      "description": "일회용품 줄이기와 전기자전거 배달을 통한 탄소배출 감축 캠페인을 소개합니다.",
      "scale": "medium",
      "industry": "retail",
      "tags": ["중견기업", "유통", "친환경배달", "탄소감축"],
      "source": "우아한형제들",
      "sourceUrl": "https://www.woowahan.com"
    },
    {
      "id": "company-15",
      "category": "company",
      "title": "넷마블 게임 접근성",
      "description": "장애인 게이머를 위한 접근성 기능 개발과 다양성 존중 문화 조성 활동을 다룹니다.",
      "scale": "large",
      "industry": "it",
      "tags": ["대기업", "IT", "게임", "접근성"],
      "source": "넷마블",
      "sourceUrl": "https://www.netmarble.com"
    }
  ],
  "survey": {
    "questions": [
      {
        "id": 1,
        "category": "environment",
        "question": "귀사는 온실가스 배출량을 측정하고 관리하고 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "체계적으로 측정하고 감축 목표를 설정하여 관리" },
          { "value": 4, "text": "측정하고 있으나 감축 목표는 미설정" },
          { "value": 3, "text": "일부 측정하고 있음" },
          { "value": 2, "text": "측정 계획은 있으나 아직 시행하지 않음" },
          { "value": 1, "text": "측정하지 않음" }
        ]
      },
      {
        "id": 2,
        "category": "environment",
        "question": "재생 에너지 사용 비율은 어느 정도입니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "전체 에너지의 50% 이상" },
          { "value": 4, "text": "30~50%" },
          { "value": 3, "text": "10~30%" },
          { "value": 2, "text": "10% 미만" },
          { "value": 1, "text": "사용하지 않음" }
        ]
      },
      {
        "id": 3,
        "category": "environment",
        "question": "폐기물 재활용 및 자원 순환 시스템을 운영하고 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "체계적인 자원 순환 시스템 운영" },
          { "value": 4, "text": "재활용 프로그램 운영 중" },
          { "value": 3, "text": "기본적인 분리수거 실시" },
          { "value": 2, "text": "계획 수립 중" },
          { "value": 1, "text": "별도 시스템 없음" }
        ]
      },
      {
        "id": 4,
        "category": "social",
        "question": "임직원의 인권과 다양성을 존중하는 정책이 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "명문화된 정책이 있고 적극 실행" },
          { "value": 4, "text": "정책은 있으나 실행 초기 단계" },
          { "value": 3, "text": "정책 수립 중" },
          { "value": 2, "text": "검토 중" },
          { "value": 1, "text": "별도 정책 없음" }
        ]
      },
      {
        "id": 5,
        "category": "social",
        "question": "안전한 근무 환경 조성을 위한 활동을 하고 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "체계적인 안전관리 시스템 운영" },
          { "value": 4, "text": "정기적인 안전교육 실시" },
          { "value": 3, "text": "기본적인 안전장비 제공" },
          { "value": 2, "text": "법적 의무사항만 준수" },
          { "value": 1, "text": "별도 활동 없음" }
        ]
      },
      {
        "id": 6,
        "category": "social",
        "question": "지역사회 공헌 활동을 하고 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "정기적이고 체계적인 활동" },
          { "value": 4, "text": "연간 계획에 따른 활동" },
          { "value": 3, "text": "비정기적 활동" },
          { "value": 2, "text": "일회성 활동" },
          { "value": 1, "text": "활동하지 않음" }
        ]
      },
      {
        "id": 7,
        "category": "governance",
        "question": "이사회의 독립성이 확보되어 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "사외이사 과반수 이상" },
          { "value": 4, "text": "사외이사 3분의 1 이상" },
          { "value": 3, "text": "사외이사 일부 있음" },
          { "value": 2, "text": "사외이사 선임 계획 있음" },
          { "value": 1, "text": "사외이사 없음" }
        ]
      },
      {
        "id": 8,
        "category": "governance",
        "question": "윤리경영 및 준법 시스템이 구축되어 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "체계적인 시스템과 정기 교육" },
          { "value": 4, "text": "기본 시스템 운영 중" },
          { "value": 3, "text": "윤리규정 보유" },
          { "value": 2, "text": "규정 수립 중" },
          { "value": 1, "text": "별도 시스템 없음" }
        ]
      },
      {
        "id": 9,
        "category": "governance",
        "question": "ESG 정보를 투명하게 공시하고 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "정기적인 ESG 보고서 발간" },
          { "value": 4, "text": "연간 보고서에 ESG 정보 포함" },
          { "value": 3, "text": "홈페이지에 일부 공개" },
          { "value": 2, "text": "공개 준비 중" },
          { "value": 1, "text": "별도 공개 없음" }
        ]
      },
      {
        "id": 10,
        "category": "governance",
        "question": "리스크 관리 체계가 구축되어 있습니까?",
        "type": "radio",
        "options": [
          { "value": 5, "text": "통합 리스크 관리 시스템 운영" },
          { "value": 4, "text": "주요 리스크 관리 프로세스 있음" },
          { "value": 3, "text": "기본적인 관리 체계" },
          { "value": 2, "text": "체계 구축 중" },
          { "value": 1, "text": "별도 체계 없음" }
        ]
      }
    ]
  }
};
