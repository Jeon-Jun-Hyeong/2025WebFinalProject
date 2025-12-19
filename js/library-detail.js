// 자료 상세 페이지 JavaScript

// 상세 콘텐츠 데이터
const DETAIL_CONTENTS = {
    "company-1": {
        content: `
            <h2>삼성전자의 ESG 경영 전략</h2>
            <p>삼성전자는 글로벌 IT 기업으로서 지속가능한 미래를 위한 ESG 경영을 핵심 전략으로 추진하고 있습니다.</p>
            
            <h3>환경(Environment) 부문</h3>
            <ul>
                <li><strong>탄소중립 목표:</strong> 2050년까지 전 사업장 탄소중립 달성</li>
                <li><strong>재생에너지:</strong> 2027년까지 미국, 유럽, 중국 사업장 100% 재생에너지 전환</li>
                <li><strong>순환경제:</strong> 2030년까지 폐전자제품 750만 톤 회수 및 재활용</li>
                <li><strong>용수 재사용:</strong> 2030년까지 반도체 사업장 용수 재사용률 95% 달성</li>
            </ul>

            <div class="highlight-box">
                <strong>주요 성과 (2024년 기준)</strong>
                <ul>
                    <li>온실가스 배출량 15% 감축 (2020년 대비)</li>
                    <li>재생에너지 사용 비율 45% 달성</li>
                    <li>플라스틱 재활용 소재 사용 20만 톤</li>
                </ul>
            </div>

            <h3>사회(Social) 부문</h3>
            <ul>
                <li><strong>인재 육성:</strong> 글로벌 교육 프로그램 운영, 연간 20만 명 교육</li>
                <li><strong>다양성 존중:</strong> 여성 임원 비율 확대, 장애인 고용 확대</li>
                <li><strong>안전보건:</strong> 무재해 사업장 인증, 협력사 안전관리 지원</li>
                <li><strong>사회공헌:</strong> 취약계층 IT 교육, 지역사회 봉사활동</li>
            </ul>

            <h3>지배구조(Governance) 부문</h3>
            <ul>
                <li><strong>이사회 독립성:</strong> 사외이사 과반수 구성</li>
                <li><strong>ESG 위원회:</strong> 이사회 내 지속가능경영위원회 운영</li>
                <li><strong>윤리경영:</strong> 글로벌 행동규범 준수, 부패방지 시스템</li>
                <li><strong>정보공시:</strong> 연간 지속가능경영보고서 발간</li>
            </ul>

            <table class="data-table">
                <thead>
                    <tr>
                        <th>ESG 평가기관</th>
                        <th>등급</th>
                        <th>특징</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>MSCI</td>
                        <td>AA</td>
                        <td>환경·사회 부문 우수</td>
                    </tr>
                    <tr>
                        <td>Sustainalytics</td>
                        <td>Medium Risk</td>
                        <td>리스크 관리 양호</td>
                    </tr>
                    <tr>
                        <td>한국ESG기준원</td>
                        <td>A+</td>
                        <td>국내 최고 등급</td>
                    </tr>
                </tbody>
            </table>

            <h3>향후 계획</h3>
            <p>삼성전자는 2030년까지 다음과 같은 목표를 설정하고 있습니다:</p>
            <ol>
                <li>제품 에너지 효율 30% 향상</li>
                <li>협력사 ESG 평가 100% 실시</li>
                <li>재활용 소재 사용 50만 톤 확대</li>
                <li>임직원 ESG 교육 100% 이수</li>
            </ol>
        `
    },
    "company-2": {
        content: `
            <h2>현대자동차의 친환경 전략</h2>
            <p>현대자동차는 전동화 전환과 수소 에너지를 중심으로 탄소중립을 추진하고 있습니다.</p>
            
            <h3>전동화 로드맵</h3>
            <ul>
                <li><strong>2030년 목표:</strong> 연간 187만 대 전기차 판매</li>
                <li><strong>라인업 확대:</strong> 11개 전기차 모델 출시 계획</li>
                <li><strong>배터리 기술:</strong> E-GMP 플랫폼 기반 800V 초고속 충전</li>
                <li><strong>주행거리:</strong> 1회 충전 500km 이상 주행 가능</li>
            </ul>

            <div class="highlight-box">
                <strong>아이오닉 시리즈 성과</strong>
                <ul>
                    <li>아이오닉 5: 2024 월드 카 오브 더 이어 수상</li>
                    <li>아이오닉 6: 공기저항계수 0.21 달성</li>
                    <li>누적 판매 50만 대 돌파 (2024년)</li>
                </ul>
            </div>

            <h3>수소 에너지 전략</h3>
            <ul>
                <li><strong>수소전기차:</strong> 넥쏘 2세대 개발, 주행거리 800km</li>
                <li><strong>상용차 전동화:</strong> 수소전기 트럭·버스 양산</li>
                <li><strong>수소 인프라:</strong> 충전소 확대 투자</li>
                <li><strong>HTWO 브랜드:</strong> 수소 연료전지 시스템 사업화</li>
            </ul>

            <h3>친환경 제조 프로세스</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>분야</th>
                        <th>현황</th>
                        <th>2030년 목표</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>공장 탄소배출</td>
                        <td>20% 감축</td>
                        <td>50% 감축</td>
                    </tr>
                    <tr>
                        <td>재생에너지</td>
                        <td>25%</td>
                        <td>100%</td>
                    </tr>
                    <tr>
                        <td>용수 재사용</td>
                        <td>85%</td>
                        <td>95%</td>
                    </tr>
                    <tr>
                        <td>폐기물 재활용</td>
                        <td>95%</td>
                        <td>99%</td>
                    </tr>
                </tbody>
            </table>

            <h3>순환경제 구축</h3>
            <p>현대자동차는 배터리 재사용 및 재활용 생태계를 구축하고 있습니다:</p>
            <ol>
                <li>사용 후 배터리 ESS(에너지저장장치) 전환</li>
                <li>배터리 소재 회수 기술 개발</li>
                <li>재생 플라스틱 내장재 사용 확대</li>
                <li>협력사 친환경 전환 지원</li>
            </ol>
        `
    },
    "company-3": {
        content: `
            <h2>네이버의 사회적 책임 활동</h2>
            <p>네이버는 디지털 플랫폼 기업으로서 기술을 통한 사회적 가치 창출에 앞장서고 있습니다.</p>
            
            <h3>디지털 포용</h3>
            <ul>
                <li><strong>어르신 디지털 교육:</strong> 전국 50개 도서관에서 스마트폰 활용법 교육</li>
                <li><strong>장애인 접근성:</strong> 네이버 앱 스크린 리더 최적화</li>
                <li><strong>AI 기술 지원:</strong> 시각장애인용 AI 점자 블록 개발</li>
                <li><strong>청각장애인 지원:</strong> 클로바 자막 기술 무료 제공</li>
            </ul>

            <div class="highlight-box">
                <strong>커넥트재단 활동</strong>
                <ul>
                    <li>부스트캠프: 무료 소프트웨어 교육 5,000명 배출</li>
                    <li>에듀테크: 온라인 교육 플랫폼 지원</li>
                    <li>창작자 지원: 크리에이터 육성 프로그램</li>
                </ul>
            </div>

            <h3>중소상공인 지원</h3>
            <ul>
                <li><strong>스마트스토어:</strong> 100만 소상공인 온라인 진출 지원</li>
                <li><strong>무료 교육:</strong> 디지털 마케팅 교육 연간 5만 명</li>
                <li><strong>수수료 인하:</strong> 소상공인 판매 수수료 최저 수준 유지</li>
                <li><strong>해외진출:</strong> 글로벌 판매 플랫폼 제공</li>
            </ul>

            <h3>환경보호 활동</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>프로젝트</th>
                        <th>내용</th>
                        <th>성과</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>그린 데이터센터</td>
                        <td>재생에너지 전환</td>
                        <td>탄소배출 30% 감축</td>
                    </tr>
                    <tr>
                        <td>해피빈 환경펀딩</td>
                        <td>환경 프로젝트 후원</td>
                        <td>200억 원 모금</td>
                    </tr>
                    <tr>
                        <td>그린 배송</td>
                        <td>전기차 배송 전환</td>
                        <td>1,000대 운영</td>
                    </tr>
                </tbody>
            </table>

            <h3>지역사회 공헌</h3>
            <p>네이버는 다양한 사회공헌 프로그램을 운영하고 있습니다:</p>
            <ol>
                <li>문화재 디지털 복원 프로젝트</li>
                <li>독립서점 지원 '커넥트 라이브러리'</li>
                <li>지역 축제 온라인 중계 지원</li>
                <li>재난 구호 긴급 기부 플랫폼</li>
            </ol>
        `
    },
    "company-4": {
        content: `
            <h2>SK하이닉스 ESG 등급 향상 전략</h2>
            <p>SK하이닉스는 글로벌 반도체 기업으로서 체계적인 ESG 관리로 높은 평가를 받고 있습니다.</p>
            
            <h3>ESG 경영 체계</h3>
            <ul>
                <li><strong>ESG 위원회:</strong> 이사회 내 ESG 전담 조직 운영</li>
                <li><strong>전사 TF:</strong> 각 부문별 ESG 실무 협의체</li>
                <li><strong>통합 관리:</strong> ESG 통합 성과지표 KPI 관리</li>
                <li><strong>정기 점검:</strong> 분기별 진행상황 보고 및 점검</li>
            </ul>

            <div class="highlight-box">
                <strong>주요 ESG 등급</strong>
                <ul>
                    <li>S&P Global CSA: 86점 (반도체 업계 최고)</li>
                    <li>CDP 기후변화: A- 등급</li>
                    <li>MSCI ESG Rating: A 등급</li>
                    <li>한국기업지배구조원: A+ 통합등급</li>
                </ul>
            </div>

            <h3>환경경영 전략</h3>
            <ul>
                <li><strong>RE100 가입:</strong> 2050년 재생에너지 100% 전환</li>
                <li><strong>탄소감축:</strong> 2030년 온실가스 배출 25% 감축</li>
                <li><strong>용수관리:</strong> 초순수 재활용 시스템 구축</li>
                <li><strong>폐기물:</strong> 무매립 사업장 인증 획득</li>
            </ul>

            <table class="data-table">
                <thead>
                    <tr>
                        <th>환경지표</th>
                        <th>2023년</th>
                        <th>2024년</th>
                        <th>증감</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>재생에너지 비율</td>
                        <td>15%</td>
                        <td>22%</td>
                        <td>+7%p</td>
                    </tr>
                    <tr>
                        <td>용수 재사용률</td>
                        <td>75%</td>
                        <td>82%</td>
                        <td>+7%p</td>
                    </tr>
                    <tr>
                        <td>폐기물 재활용률</td>
                        <td>92%</td>
                        <td>96%</td>
                        <td>+4%p</td>
                    </tr>
                </tbody>
            </table>

            <h3>사회공헌 활동</h3>
            <p>SK하이닉스는 지역사회와 함께 성장하는 활동을 전개합니다:</p>
            <ol>
                <li>반도체 인재 육성: 대학 협력 프로그램</li>
                <li>협력사 상생: ESG 컨설팅 무료 지원</li>
                <li>안전보건: 협력사 안전관리 시스템 구축</li>
                <li>지역경제: 이천·청주 지역 일자리 창출</li>
            </ol>

            <h3>지배구조 투명성</h3>
            <ul>
                <li><strong>이사회:</strong> 사외이사 비율 60% 이상</li>
                <li><strong>감사위원회:</strong> 독립성 강화</li>
                <li><strong>주주권리:</strong> 전자투표제 도입</li>
                <li><strong>공시:</strong> ESG 정보 통합 보고</li>
            </ul>
        `
    },
    "company-5": {
        content: `
            <h2>LG에너지솔루션 배터리 재활용</h2>
            <p>LG에너지솔루션은 전기차 배터리의 전 생애주기 관리를 통해 순환경제를 실현하고 있습니다.</p>
            
            <h3>배터리 재사용(Reuse)</h3>
            <ul>
                <li><strong>ESS 전환:</strong> 전기차 사용 후 배터리를 에너지저장장치로 활용</li>
                <li><strong>성능 진단:</strong> AI 기반 배터리 상태 분석 시스템</li>
                <li><strong>2차 수명:</strong> ESS로 추가 10년 이상 사용</li>
                <li><strong>실증 프로젝트:</strong> 제주도 재생에너지 ESS 구축</li>
            </ul>

            <div class="highlight-box">
                <strong>배터리 재활용 목표</strong>
                <ul>
                    <li>2030년까지 10만 톤 이상 재활용</li>
                    <li>리튬 회수율 95% 이상</li>
                    <li>재활용 배터리 성능 신품 대비 90%</li>
                </ul>
            </div>

            <h3>배터리 재활용(Recycle)</h3>
            <ul>
                <li><strong>습식 공정:</strong> 리튬, 니켈, 코발트 99% 회수</li>
                <li><strong>건식 공정:</strong> 에너지 효율적인 재활용 기술</li>
                <li><strong>폐배터리 수거:</strong> 전국 수거 네트워크 구축</li>
                <li><strong>글로벌 협력:</strong> 재활용 업체와 파트너십</li>
            </ul>

            <table class="data-table">
                <thead>
                    <tr>
                        <th>소재</th>
                        <th>회수율</th>
                        <th>활용처</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>리튬</td>
                        <td>95%</td>
                        <td>신규 배터리 생산</td>
                    </tr>
                    <tr>
                        <td>니켈</td>
                        <td>98%</td>
                        <td>양극재 제조</td>
                    </tr>
                    <tr>
                        <td>코발트</td>
                        <td>97%</td>
                        <td>양극재 제조</td>
                    </tr>
                    <tr>
                        <td>알루미늄</td>
                        <td>99%</td>
                        <td>케이스 제작</td>
                    </tr>
                </tbody>
            </table>

            <h3>순환경제 생태계</h3>
            <p>LG에너지솔루션은 배터리 밸류체인 전반의 순환경제를 구축합니다:</p>
            <ol>
                <li>친환경 원료 채굴: 책임있는 광물 조달</li>
                <li>저탄소 생산: 재생에너지 100% 공장 운영</li>
                <li>장수명 설계: 20년 이상 사용 가능 배터리</li>
                <li>재제조 기술: 재활용 소재 80% 활용</li>
            </ol>

            <h3>글로벌 재활용 네트워크</h3>
            <ul>
                <li><strong>한국:</strong> 오창 배터리 재활용 센터</li>
                <li><strong>미국:</strong> GM과 배터리 재활용 합작</li>
                <li><strong>유럽:</strong> 폴란드 재활용 시설 구축</li>
                <li><strong>중국:</strong> CATL과 기술 협력</li>
            </ul>
        `
    },
    "statistics-1": {
        content: `
            <h2>2024 ESG 투자 규모 현황</h2>
            <p>전 세계적으로 ESG 투자가 급증하고 있으며, 한국도 예외가 아닙니다.</p>
            
            <h3>글로벌 ESG 투자 규모</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>지역</th>
                        <th>2022년</th>
                        <th>2024년</th>
                        <th>증가율</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>북미</td>
                        <td>17.1조 달러</td>
                        <td>21.5조 달러</td>
                        <td>+25.7%</td>
                    </tr>
                    <tr>
                        <td>유럽</td>
                        <td>14.1조 달러</td>
                        <td>18.3조 달러</td>
                        <td>+29.8%</td>
                    </tr>
                    <tr>
                        <td>아시아태평양</td>
                        <td>5.2조 달러</td>
                        <td>7.8조 달러</td>
                        <td>+50.0%</td>
                    </tr>
                    <tr>
                        <td>전 세계</td>
                        <td>40.5조 달러</td>
                        <td>52.1조 달러</td>
                        <td>+28.6%</td>
                    </tr>
                </tbody>
            </table>

            <div class="highlight-box">
                <strong>핵심 트렌드</strong>
                <ul>
                    <li>ESG 채권 발행 전년 대비 45% 증가</li>
                    <li>탄소중립 펀드 자산 100조 원 돌파</li>
                    <li>임팩트 투자 연평균 35% 성장</li>
                </ul>
            </div>

            <h3>국내 ESG 투자 현황</h3>
            <ul>
                <li><strong>ESG 펀드:</strong> 순자산 총액 25조 원 (2024년 말)</li>
                <li><strong>ESG 채권:</strong> 발행액 연간 15조 원</li>
                <li><strong>ESG ETF:</strong> 30개 상품, 순자산 5조 원</li>
                <li><strong>기관투자:</strong> 국민연금 ESG 투자 비중 30%</li>
            </ul>

            <h3>투자 전략별 분류</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>전략</th>
                        <th>비중</th>
                        <th>특징</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>네거티브 스크리닝</td>
                        <td>35%</td>
                        <td>유해 산업 제외</td>
                    </tr>
                    <tr>
                        <td>ESG 통합</td>
                        <td>28%</td>
                        <td>ESG 요소 투자 분석</td>
                    </tr>
                    <tr>
                        <td>주주관여</td>
                        <td>20%</td>
                        <td>의결권 행사</td>
                    </tr>
                    <tr>
                        <td>임팩트 투자</td>
                        <td>12%</td>
                        <td>사회적 가치 창출</td>
                    </tr>
                    <tr>
                        <td>테마 투자</td>
                        <td>5%</td>
                        <td>특정 주제 집중</td>
                    </tr>
                </tbody>
            </table>

            <h3>섹터별 ESG 투자 선호도</h3>
            <ol>
                <li><strong>재생에너지:</strong> 태양광, 풍력 프로젝트 투자 급증</li>
                <li><strong>전기차:</strong> 배터리, 충전 인프라 투자 확대</li>
                <li><strong>그린빌딩:</strong> 친환경 건축물 투자 증가</li>
                <li><strong>수자원:</strong> 물 관리 기술 투자 주목</li>
            </ol>

            <h3>향후 전망</h3>
            <p>2030년까지 글로벌 ESG 투자 규모는 약 80조 달러에 달할 것으로 예상됩니다. 주요 성장 동력은 다음과 같습니다:</p>
            <ul>
                <li>각국 정부의 ESG 공시 의무화</li>
                <li>MZ세대의 ESG 투자 선호</li>
                <li>기후변화 대응 규제 강화</li>
                <li>ESG 성과와 재무 성과의 상관관계 입증</li>
            </ul>
        `
    },
    "legal-1": {
        content: `
            <h2>ESG 공시 의무화 법안</h2>
            <p>2025년부터 단계적으로 시행되는 ESG 정보 공시 의무화로 기업의 투명성이 강화됩니다.</p>
            
            <h3>법안 주요 내용</h3>
            <ul>
                <li><strong>시행 시기:</strong> 2025년 1월 1일부터 단계적 시행</li>
                <li><strong>적용 대상:</strong> 자산 2조 원 이상 상장사부터 의무 적용</li>
                <li><strong>공시 항목:</strong> 환경, 사회, 지배구조 전 영역</li>
                <li><strong>제출 주기:</strong> 연 1회 사업보고서와 함께 제출</li>
            </ul>

            <div class="highlight-box">
                <strong>단계적 적용 일정</strong>
                <ul>
                    <li>2025년: 자산 2조 원 이상 상장사 (약 300개사)</li>
                    <li>2027년: 자산 1조 원 이상 상장사 (약 600개사)</li>
                    <li>2030년: 전체 코스피 상장사 (약 900개사)</li>
                </ul>
            </div>

            <h3>필수 공시 항목</h3>
            <table class="data-table">
                <thead>
                    <tr>
                        <th>영역</th>
                        <th>공시 항목</th>
                        <th>세부 내용</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>환경(E)</td>
                        <td>온실가스 배출량</td>
                        <td>Scope 1, 2, 3 배출량 및 감축 목표</td>
                    </tr>
                    <tr>
                        <td>환경(E)</td>
                        <td>에너지 사용량</td>
                        <td>재생에너지 사용 비율 포함</td>
                    </tr>
                    <tr>
                        <td>사회(S)</td>
                        <td>임직원 현황</td>
                        <td>다양성, 안전보건, 인권 정책</td>
                    </tr>
                    <tr>
                        <td>사회(S)</td>
                        <td>협력사 관리</td>
                        <td>공급망 ESG 관리 체계</td>
                    </tr>
                    <tr>
                        <td>지배구조(G)</td>
                        <td>이사회 구성</td>
                        <td>독립성, 다양성, ESG 전문성</td>
                    </tr>
                    <tr>
                        <td>지배구조(G)</td>
                        <td>윤리경영</td>
                        <td>부패방지, 준법 시스템</td>
                    </tr>
                </tbody>
            </table>

            <h3>기업 준비사항</h3>
            <ol>
                <li><strong>데이터 관리 시스템 구축</strong>
                    <ul>
                        <li>ESG 데이터 수집·분석 시스템 도입</li>
                        <li>전사적 ESG 데이터베이스 구축</li>
                    </ul>
                </li>
                <li><strong>내부 역량 강화</strong>
                    <ul>
                        <li>ESG 전담 조직 신설 또는 확대</li>
                        <li>임직원 ESG 교육 실시</li>
                    </ul>
                </li>
                <li><strong>외부 검증 준비</strong>
                    <ul>
                        <li>제3자 검증 체계 마련</li>
                        <li>국제 표준 준수 (GRI, TCFD 등)</li>
                    </ul>
                </li>
                <li><strong>협력사 관리</strong>
                    <ul>
                        <li>공급망 ESG 실사</li>
                        <li>협력사 ESG 평가 시스템</li>
                    </ul>
                </li>
            </ol>

            <h3>미공시 시 제재</h3>
            <ul>
                <li><strong>과태료:</strong> 최대 1억 원 부과</li>
                <li><strong>주식 거래정지:</strong> 반복 위반 시 가능</li>
                <li><strong>투자 제한:</strong> 기관투자자 투자 배제</li>
                <li><strong>평판 리스크:</strong> 공시 불성실 기업 명단 공개</li>
            </ul>

            <h3>기대 효과</h3>
            <p>ESG 공시 의무화로 다음과 같은 긍정적 효과가 예상됩니다:</p>
            <ul>
                <li>기업의 ESG 경영 수준 향상</li>
                <li>투자자의 정보 접근성 개선</li>
                <li>자본시장의 투명성 증대</li>
                <li>국제 ESG 기준과의 정합성 확보</li>
            </ul>
        `
    }
};

// URL에서 자료 ID 가져오기
function getResourceIdFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

// 자료 상세 정보 로드
function loadResourceDetail() {
    const resourceId = getResourceIdFromURL();
    
    if (!resourceId) {
        alert('잘못된 접근입니다.');
        window.location.href = './index.html';
        return;
    }

    // MOCK_DATA에서 해당 자료 찾기
    const resource = MOCK_DATA.library.find(item => item.id === resourceId);
    
    if (!resource) {
        alert('자료를 찾을 수 없습니다.');
        window.location.href = './index.html';
        return;
    }

    // 기본 정보 표시
    displayResourceInfo(resource);
    
    // 상세 콘텐츠 표시
    displayDetailContent(resourceId);
}

// 자료 기본 정보 표시
function displayResourceInfo(resource) {
    // 카테고리
    const categoryNames = {
        'company': '기업 정보',
        'statistics': '통계 정보',
        'legal': '법률 정보'
    };
    document.getElementById('detail-category').textContent = categoryNames[resource.category] || resource.category;
    
    // 제목
    document.getElementById('detail-title').textContent = resource.title;
    
    // 규모 (company인 경우만)
    const scaleDiv = document.getElementById('detail-scale');
    if (resource.scale && resource.scale !== 'all') {
        const scaleNames = {
            'large': '대기업',
            'medium': '중견기업',
            'small': '중소기업'
        };
        scaleDiv.innerHTML = `<strong>규모:</strong> ${scaleNames[resource.scale]}`;
    } else {
        scaleDiv.style.display = 'none';
    }
    
    // 산업 (company인 경우만)
    const industryDiv = document.getElementById('detail-industry');
    if (resource.industry && resource.industry !== 'all') {
        const industryNames = {
            'manufacturing': '제조',
            'it': 'IT/기술',
            'finance': '금융',
            'energy': '에너지',
            'retail': '유통'
        };
        industryDiv.innerHTML = `<strong>산업:</strong> ${industryNames[resource.industry]}`;
    } else {
        industryDiv.style.display = 'none';
    }
    
    // 태그
    const tagsDiv = document.getElementById('detail-tags');
    if (resource.tags && resource.tags.length > 0) {
        tagsDiv.innerHTML = resource.tags.map(tag => 
            `<span class="detail-tag">${tag}</span>`
        ).join('');
    } else {
        tagsDiv.style.display = 'none';
    }
    
    // 출처
    document.getElementById('detail-source').innerHTML = `
        <strong>출처:</strong> 
        <a href="${resource.sourceUrl}" target="_blank" rel="noopener">${resource.source}</a>
        <p style="margin-top: 0.5rem; color: #666; font-size: 0.9rem;">
            ${resource.description}
        </p>
    `;
}

// 상세 콘텐츠 표시
function displayDetailContent(resourceId) {
    const contentDiv = document.getElementById('detail-content');
    
    if (DETAIL_CONTENTS[resourceId]) {
        contentDiv.innerHTML = DETAIL_CONTENTS[resourceId].content;
    } else {
        // 기본 콘텐츠 (상세 내용이 아직 작성되지 않은 경우)
        const resource = MOCK_DATA.library.find(item => item.id === resourceId);
        contentDiv.innerHTML = `
            <h2>소개</h2>
            <p>${resource.description}</p>
            
            <div class="highlight-box">
                <p><strong>이 자료는 준비 중입니다.</strong></p>
                <p>더 자세한 정보는 출처 링크를 확인해주세요.</p>
            </div>
            
            <h3>관련 태그</h3>
            <p>${resource.tags ? resource.tags.join(', ') : '없음'}</p>
        `;
    }
}

// 페이지 로드 시 실행
document.addEventListener('DOMContentLoaded', function() {
    loadResourceDetail();
});
