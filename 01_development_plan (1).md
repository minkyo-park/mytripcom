# 마이트립닷컴 사이트 개발 계획서

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 도메인 | `mytrip.exp-offer.co.kr` |
| 사이트명 | 마이트립닷컴 |
| 작성자 (author) | 마이트립닷컴 |
| 타깃 키워드 | "마이트립닷컴" (Primary), "마이트립닷컴 할인코드", "마이트립 항공권 쿠폰", "마이트립 호텔 할인", "마이트립 고객센터" (Secondary) |
| 사이트 목적 | Mytrip.com (Etraveli Group)의 할인코드/쿠폰 정보 제공 + 어필리에이트 전환 |
| 페이지 수 | 2개 (메인 + 고객센터) |
| 기술 스택 | HTML / CSS / JavaScript (Vanilla) |
| 빌드 툴 | Lovable |
| SEO 부가물 | sitemap.xml, robots.txt |

### Mytrip.com 상품 카테고리 현실 점검 (요청 시 변경 가능)
- **항공권**: 메인 상품 (650+ 항공사 비교) ✅
- **호텔**: 제3자(Booking 계열) 연계, 제한적 ⚠️
- **투어**: 직접 판매하지 않음 ❌ — 본 계획서에서는 "여행 패키지·렌터카·취소보장" 등 인접 상품으로 대체 제안

---

## 2. 사이트 구조

```
mytrip.exp-offer.co.kr/
├── index.html              ← 메인 페이지
├── support.html            ← 고객센터 페이지
├── sitemap.xml
├── robots.txt
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js         ← FAQ 아코디언, 스무스 스크롤, 코드 복사
│   └── images/
│       └── (히어로 이미지, OG 이미지 등)
└── favicon.ico
```

내부 링크 구조:
- 메인 → 고객센터: 헤더 nav + 본문 내 "쿠폰 적용 안 될 때" CTA
- 고객센터 → 메인: 헤더 nav + 본문 내 "다른 쿠폰 보기" CTA

---

## 3. 페이지별 상세 설계

### 3-1. 메인 페이지 (index.html)

**메타데이터**
- `<title>마이트립닷컴</title>`
- `<meta name="description" content="마이트립닷컴(Mytrip.com) 항공권·호텔·여행 패키지 할인코드와 쿠폰 모음. 적용 방법, 자주 묻는 질문, Mytrip 고객센터 연락처까지 한 번에 정리.">` (130자)
- `<meta name="author" content="마이트립닷컴">`
- `<meta property="og:site_name" content="마이트립닷컴">`
- `<meta property="og:title" content="마이트립닷컴">`
- `<meta property="og:type" content="website">`
- `<meta property="og:url" content="https://mytrip.exp-offer.co.kr/">`
- `<link rel="canonical" href="https://mytrip.exp-offer.co.kr/">`

**섹션 구성 (위에서 아래로)**

#### Section 1: 헤더 / 인트로 (히어로)
- 사이트명: "마이트립닷컴"
- 한 줄 소개: "전 세계 650개 이상 항공사를 비교하는 마이트립닷컴 할인코드 모음"
- 주요 CTA 버튼 1~2개: "할인코드 보기" / "마이트립닷컴 바로가기" (어필리에이트 링크)

#### Section 2: 항공권 할인코드
- "마이트립닷컴 항공권 할인코드" h2
- 도입 한 단락: 항공권이 마이트립닷컴 핵심 상품임을 명시
- 쿠폰 카드 그리드 (모바일 1열 / 데스크탑 3열):
  - **첫 예약 10% 쿠폰** — 신규 회원 전용
  - **항공권 base fare 2~4% 코드** — 최소 결제 금액 없음
  - **학생 할인 코드** — 학생 인증 시 추가 할인
  - **글로벌 통합 코드** (전 세계 사용 가능)
  - **국가별 코드** (KR, US, DE 등 — 실제 코드는 각 사이트에서 매월 갱신)
  - **이메일 구독 쿠폰** — 메일링 가입 시 10% 받기
- 각 카드: 할인율 / 조건 / "코드 받기" 버튼 (클릭 시 어필리에이트 링크 + JS로 코드 자동 복사)

#### Section 3: 호텔 할인코드
- "마이트립닷컴 호텔 할인코드" h2
- 도입: Mytrip.com의 호텔은 Booking 계열 파트너 연계로 제공됨을 안내
- 쿠폰/딜 카드:
  - **Genius 멤버십 10~20% 할인** (로열티 프로그램)
  - **Getaway Deals 최대 20%** — 글로벌 호텔 세일
  - **Last-Minute Flash Deals 15%+** — 임박 예약 특가
  - **항공권+호텔 패키지 할인** — 결합 예약 시
- 각 카드에 "예약하러 가기" CTA

#### Section 4: 투어 할인코드 (인접 상품으로 대체)
- "마이트립닷컴 여행 옵션 할인" h2 (또는 "마이트립닷컴 투어 할인코드" 유지)
- 도입: 투어 직접 상품은 없지만, 여행 부가 상품 할인 안내
- 카드:
  - **렌터카 10% 할인** — Rentalcars 파트너 (Genius 라벨 차량)
  - **Premium Support 패키지** — 일정 변경/위탁 수하물 등 부가 혜택
  - **Cancellation Protection** — 취소보장 옵션
  - **항공+호텔+렌터카 통합 패키지**
- 각 카드에 "자세히 보기" CTA

> ⚠️ **민교님 결정 사항**: 이 섹션을 (a) "여행 옵션 할인"으로 리네이밍, (b) "렌터카 할인"으로 변경, (c) 그대로 "투어 할인코드"로 유지 중 선택. Lovable 프롬프트에는 (a) 리네이밍 + 위 콘텐츠로 작성됨. 변경 원하시면 말씀.

#### Section 5: 마이트립닷컴 설명
- "마이트립닷컴(Mytrip.com)이란?" h2
- 회사 정보 박스:
  - 운영사: Etraveli Group
  - 설립: 2007년
  - 본사: 스웨덴/그리스 (자료별 차이)
  - 한국 도메인: kr.mytrip.com
  - 주요 상품: 항공권, 호텔, 렌터카
  - 항공사 비교: 650+ 항공사
  - 운영 국가: 40개 이상
- 사용 방법 4단계 가이드:
  1. mytrip.com 접속 후 출발지/목적지/날짜 입력
  2. 검색 결과에서 가장 합리적인 항공편 선택
  3. 결제 단계의 "Promo Code" 입력란에 할인코드 입력
  4. 할인 적용 확인 후 결제 완료

#### Section 6: FAQ
- "자주 묻는 질문" h2
- 아코디언 UI (JS 토글)
- 8개 질문 (02_research_information.md "4-1" 참고)
- FAQPage Schema.org JSON-LD 삽입

#### Footer
- 사이트 소개 한 줄
- 고객센터 페이지 링크
- 카피라이트

---

### 3-2. 고객센터 페이지 (support.html)

**메타데이터**
- `<title>마이트립닷컴 고객센터 - 마이트립닷컴</title>`
- `<meta name="description" content="마이트립닷컴(Mytrip.com) 고객센터 연락처, 한국어 운영시간, 이메일, 자주 묻는 질문 정리. 항공권 변경·환불·예약 문의 시 참고.">` (115자)
- `<meta name="author" content="마이트립닷컴">`
- `<meta property="og:site_name" content="마이트립닷컴">`
- `<meta property="og:title" content="마이트립닷컴 고객센터 - 마이트립닷컴">`
- `<meta property="og:url" content="https://mytrip.exp-offer.co.kr/support.html">`
- `<link rel="canonical" href="https://mytrip.exp-offer.co.kr/support.html">`

**섹션 구성**

#### Section 1: 마이트립닷컴 고객센터
- "마이트립닷컴 고객센터 연락처" h2
- 정보 박스:
  - 한국어 상담 운영시간: 16:00 ~ 01:00 (KST)
  - 다국어 상담: 24시간 (영어 포함 20개 이상 언어)
  - 문의 채널: 전화 / 이메일 / 웹사이트 폼
  - 한국어 지원 페이지: kr.mytrip.com/rf/contact-us
  - "내 예약" 페이지를 통한 셀프 서비스 가능
- "전화 걸기 전 준비물":
  - 예약 번호 (Booking ID)
  - 결제 카드 끝 4자리
  - 가입 이메일 주소
  - 항공편 일정 정보 (변경/취소 시)
- "빠른 처리 팁":
  - 한국어 상담 시간(16:00~01:00 KST) 내 전화
  - 이메일은 24시간 접수 가능, 응답 평균 1~2일
  - 출발 4시간 이전까지 취소 가능 (취소보장 옵션 가입 시)

#### Section 2: 자주묻는 질문
- "마이트립닷컴 자주 묻는 질문" h2
- 10개 질문, 아코디언 UI (02_research_information.md "4-2" 참고)
- 질문 카테고리:
  - 예약 관련 (3개)
  - 변경/취소/환불 관련 (4개)
  - 결제/할인코드 관련 (2개)
  - 수하물/체크인 관련 (1개)
- FAQPage Schema.org JSON-LD 삽입

#### Section 3: 마이트립닷컴에 대한 정보
- "마이트립닷컴은 어떤 회사인가요?" h2
- 단락 형식 또는 정보 카드:
  - 운영사 및 설립 (Etraveli Group, 2007)
  - 본사 위치 (스웨덴/그리스)
  - 한국 도메인
  - 주요 상품 (항공권 메타서치)
  - 비교 항공사 수 (650+)
  - 결제 수단: Visa, Mastercard, PayPal, Klarna 등
  - 자매 브랜드: Gotogate, Supersaver, Travelstart, Seat24 등 (Etraveli Group 산하)
  - 모바일 앱 이용 가능 (iOS / Android)
- "마이트립닷컴의 강점":
  - 항공사 직접 노출보다 가격 비교 용이
  - 메타서치 사이트(스카이스캐너 등)에서 최저가 노출 빈도 높음
  - 모바일 앱 전용 무료 사전 체크인 (15유로 상당)
- "예약 시 확인 포인트" (긍정적 톤으로):
  - 결제 전 옵션 추가 항목(보험, 좌석 지정 등) 확인
  - 항공사 직접 예약 대비 가격/조건 비교
  - 취소·변경 정책은 항공사 규정에 따름

#### Footer (메인과 동일)

---

## 4. SEO 설정

### 4-1. 공통 메타 태그
```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow">
<meta name="author" content="마이트립닷컴">
<meta property="og:site_name" content="마이트립닷컴">
<meta property="og:locale" content="ko_KR">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

### 4-2. 구조화 데이터 (JSON-LD)
- 메인 페이지: `WebSite` + `FAQPage` 스키마
- 고객센터 페이지: `FAQPage` + `Organization`(고객센터 정보) 스키마
- 양쪽 페이지 모두 `BreadcrumbList`

### 4-3. sitemap.xml
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://mytrip.exp-offer.co.kr/</loc>
    <lastmod>2026-05-06</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://mytrip.exp-offer.co.kr/support.html</loc>
    <lastmod>2026-05-06</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
```

### 4-4. robots.txt
```
User-agent: *
Allow: /

Sitemap: https://mytrip.exp-offer.co.kr/sitemap.xml
```

---

## 5. 디자인 방향

### 5-1. 톤 앤 매너
- **모바일 퍼스트**
- **컨버전 중심**: 할인코드 카드 클릭 → 어필리에이트 링크 + 코드 자동 복사
- 항공·여행 분위기 (블루/시안 계열) — Mytrip.com 브랜드 컬러 차별화

### 5-2. 컬러
- 메인: 시안~블루 (여행/하늘 분위기) 또는 다크 네이비
- 액센트: 옐로우/오렌지 (CTA)
- 배경: 화이트~라이트 그레이

### 5-3. 타이포그래피
- 본문: Pretendard 또는 Noto Sans KR
- 헤드라인: 굵게
- 모바일 최소 본문 16px

### 5-4. 컴포넌트
- 인트로 헤더: 사이트명 + 한 줄 소개 + 메인 CTA
- 쿠폰 카드: 좌측 할인율(%) 큰 텍스트, 우측 조건/CTA, **클릭 시 코드 자동 복사** (Vanilla JS)
- FAQ 아코디언
- 정보 박스 (Mytrip.com 회사 정보)

---

## 6. 어필리에이트 / CTA 전략

- **모든 "쿠폰 받기" / "예약하러 가기" CTA는 어필리에이트 링크**
- placeholder: `#` 또는 `https://kr.mytrip.com/`
- CTA 위치:
  - 인트로 헤더 (최상단)
  - 각 쿠폰 카드
  - 마이트립닷컴 설명 섹션 마지막
  - 고객센터 페이지 푸터 부근
- 코드 복사 + 어필리에이트 이동을 한 번의 클릭으로 처리하는 JS 함수 권장

---

## 7. 빌드 체크리스트

- [ ] index.html 작성 (헤더 + 6개 섹션 + 푸터)
- [ ] support.html 작성 (헤더 + 3개 섹션 + 푸터)
- [ ] assets/css/style.css (반응형, 모바일 우선)
- [ ] assets/js/main.js (FAQ 아코디언, 코드 복사, 스무스 스크롤)
- [ ] sitemap.xml
- [ ] robots.txt
- [ ] favicon.ico
- [ ] OG 이미지 1장 (1200×630)
- [ ] FAQPage JSON-LD 양쪽 페이지에 삽입
- [ ] 모든 CTA에 placeholder 어필리에이트 링크 삽입

---

*본 계획서는 02_research_information.md (콘텐츠 데이터)와 함께 사용되며, 03_lovable_prompt.md에 의해 Lovable에 전달됩니다.*
