# DONGWHA SCM 교안 프로젝트 구조 가이드

> 웹서버 기반 운영을 전제로 한 폴더 구조 및 파일 관리 가이드입니다.

---

## 폴더 구조

```
dongwha-scm/
│
├── index.html                  ← 모듈 선택 허브 (입구 페이지)
│
├── shared/                     ← 전 모듈 공통 리소스
│   ├── common.css
│   ├── common.js
│   └── images/
│
├── sd/
│   └── sd.html                 ← SD 모듈 교안
│
├── mm/
│   └── mm.html                 ← MM 모듈 교안
│
├── pp/
│   └── pp.html                 ← PP 모듈 교안
│
├── fi/
│   └── fi.html                 ← FI 모듈 교안
│
└── hr/
    └── hr.html                 ← HR 모듈 교안
```

---

## 각 파일의 역할

### index.html — 모듈 선택 허브
- 접속 시 가장 먼저 보이는 페이지
- PP / MM / SD 모듈 카드 표시
- 각 카드 클릭 시 해당 모듈 교안으로 이동

```html
<!-- 예시: index.html에서 모듈 링크 (프로세스 흐름 순서) -->
<a href="./sd/sd.html">SD — 영업관리</a>
<a href="./mm/mm.html">MM — 자재관리</a>
<a href="./pp/pp.html">PP — 생산관리</a>
<a href="./fi/fi.html">FI — 재무회계</a>
<a href="./hr/hr.html">HR — 인사관리</a>
```

---

### shared/common.css — 공통 스타일
현재 각 모듈 HTML 파일 상단 `<style>` 태그 안에 있는 CSS를 이 파일로 분리합니다.

**포함 내용:**
- CSS 변수 (디자인 토큰: 색상, 폰트, 여백)
- 레이아웃 (사이드바, 콘텐츠 영역)
- 공통 컴포넌트 (뱃지, 테이블, 팁박스, T-code 팝업)
- 다이어그램 스타일

**각 모듈 HTML에서 불러오는 방법:**
```html
<link rel="stylesheet" href="../shared/common.css">
```

---

### shared/common.js — 공통 함수
현재 각 모듈 HTML에 중복으로 들어가 있는 JS 함수를 이 파일로 분리합니다.

**포함 내용:**
- `showPage()` — 페이지 전환
- `openTcode()` — T-code 상세 팝업
- `parseText()` — T-code 텍스트 파싱
- 사이드바 아코디언 렌더링
- `renderDetail()` — 프로세스 상세 렌더링

**각 모듈 HTML에서 불러오는 방법:**
```html
<script src="../shared/common.js"></script>
```

---

### shared/images/ — 공통 이미지
**T-code별로 폴더를 나눠서 저장합니다.**

```
shared/images/
├── MD04/          ← PP, MM 공통 참조 가능
│   ├── step1.png
│   └── step2.png
├── ME51N/         ← PP(구매요청), MM 공통 참조 가능
│   ├── step1.png
│   └── step2.png
└── ...
```

**이미지 경로 규칙:**
```javascript
// pp.html 또는 mm.html에서 공통 이미지 참조 시
`../shared/images/${tcode}/step${n}.png`

// 예시
"../shared/images/MD04/step1.png"
"../shared/images/ME51N/step2.png"
```

**이미지 없을 때 자동 숨김 (기존 방식 유지):**
```html
<img src="../shared/images/MD04/step1.png"
     onerror="this.parentElement.style.display='none'">
```

---

### pp/pp.html, mm/mm.html, sd/sd.html — 모듈별 교안
각 파일에는 해당 모듈 **고유 데이터만** 포함합니다.

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>DONGWHA SCM · PP — 생산관리 교안</title>

  <!-- 공통 스타일 -->
  <link rel="stylesheet" href="../shared/common.css">
</head>
<body>
  <!-- HTML 구조 (공통 레이아웃) -->
  ...

  <script>
    // ✅ 이 파일에만 있는 것: 모듈 고유 데이터
    const TCODE = { /* PP 전용 T-code 정의 */ };
    const DETAIL = { /* PP 전용 프로세스 정의 */ };
    const NAV = [ /* PP 전용 메뉴 구조 */ ];

    // ✅ 다이어그램 생성 함수 (모듈별로 다름)
    function generateProductionPlanningDiagram() { ... }
  </script>

  <!-- 공통 함수 -->
  <script src="../shared/common.js"></script>
</body>
</html>
```

---

## 이미지 파일 관리 규칙

| 항목 | 규칙 |
|------|------|
| 저장 위치 | `shared/images/[T-code명]/` |
| 파일명 | `step1.png`, `step2.png`, ... (순서대로) |
| 파일 형식 | PNG 권장 |
| 추가 시점 | T-code 상세 페이지 작성 후 함께 추가 |
| 공통 여부 | T-code가 여러 모듈에서 쓰이면 shared에 1개만 관리 |

---

## 법인 추가 시 확장 방법

현재는 동화기업(마루공장) 단일 법인 기준입니다.
법인이 추가되면 아래 구조로 확장합니다.

```
dongwha-scm/
├── index.html
│
├── shared/
│   ├── common.css
│   └── common.js
│
├── dongwha/                    ← 동화기업
│   ├── index.html
│   ├── shared/images/
│   ├── sd/sd.html
│   ├── mm/mm.html
│   ├── pp/pp.html
│   ├── fi/fi.html
│   └── hr/hr.html
│
└── corp-b/                     ← 법인B
    ├── index.html
    ├── shared/images/
    ├── sd/sd.html
    └── mm/mm.html
```

> **핵심 원칙:** CSS/JS는 최상위 `shared/`에서 공유, 이미지는 법인별로 분리

---

## 작업 순서 (현재 → 분리 시점)

```
현재 (단일 파일)
  pp_process_map_final.html
        ↓ PP 완성 후
1단계: 모듈별 파일 분리
  pp/pp.html  mm/mm.html  sd/sd.html
        ↓ 전 모듈 초안 완성 후
2단계: shared/ 분리
  CSS, JS, 이미지를 shared/로 추출
        ↓ 법인 추가 시
3단계: 법인별 폴더 구조로 전환
```

---

작성일: 2026-05-11
작성자: DONGWHA SCM팀
