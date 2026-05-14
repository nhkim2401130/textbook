# DONGWHA SCM 교안 운영 구조 가이드

> GitHub Pages 기반 웹서버 운영을 전제로 한 폴더 구조 및 파일 관리 가이드입니다.

---

## 📚 모듈 교안 작성 담당자 빠른 시작

> 본인 모듈(SD · FI · HR …)의 **교안 작성을 맡게 되셨다면** 이 README가 아니라 **`교안작성 가이드.md`**를 보시면 됩니다.

| 무엇이 필요한가 | 어디를 보면 되나 |
|---|---|
| 내 모듈 교안 1차 받기 | **§10 claude.ai 의뢰 절차** (모듈 교안 작성자용) |
| 의뢰서 양식 (NAV·팀·색상) | **§9.4 의뢰 템플릿** |
| 1차 받은 후 회사 프로세스로 보강 | **§10.5 검수·보강 단계** + **§7.0 권장 워크플로우** |
| T-Code 페이지에 뭐가 들어가는지 | **§3.2 T-Code 표준 작성 수준** (ME51N 모범 예시) |
| 모듈마다 페이지 구성이 다른가? | **§5.x 모듈별 페이지 구성의 가변성** — 추가/삭제/재구성 자유 |
| 라이브 결과물 미리 보기 | https://dongwha-scm.github.io/Dongwha-SCM/pp/pp.html (PP 모듈) |

**한 줄 요약**: 의뢰서 한 장(§9.4) → claude.ai에 가이드·PP 파일 첨부(§10.2)와 함께 전송 → 4개 파일 코드 받아 GitHub 업로드(§10.4) → 회사 프로세스로 보강(§10.5).

---

## 배포 환경

| 항목 | 내용 |
|------|------|
| 호스팅 | GitHub Pages (Public 저장소) |
| 저장소 | https://github.com/dongwha-scm/Dongwha-SCM |
| 접속 URL | https://dongwha-scm.github.io/Dongwha-SCM/ |
| 관리 주체 | DONGWHA SCM팀 |

---

## 현재 폴더 구조

```
Dongwha-SCM/
│
├── index.html                  ← 모듈 선택 허브 (입구 페이지)
├── README.md                   ← 프로젝트 구조 가이드 (이 파일)
│
├── pp/                         ← PP 모듈
│   ├── pp.html                 ← UI + 렌더링 로직 (CSS 포함)
│   ├── data/
│   │   ├── tcode.js            ← PP T-code 정의
│   │   ├── dwe-diagrams.js     ← 동화기업 SVG 다이어그램 함수
│   │   ├── dwe.js              ← 동화기업 CORP_META + DETAIL + NAV
│   │   └── corp-b.js           ← 법인B 샘플 (CORP_META + DETAIL override + NAV)
│   └── images/
│       ├── MD04/
│       └── ...
│
└── mm/                         ← MM 모듈
    ├── mm.html                 ← UI + 렌더링 로직 (CSS 포함)
    ├── data/
    │   ├── tcode.js            ← MM T-code 정의
    │   ├── dwe-diagrams.js     ← 동화기업 SVG 다이어그램 함수
    │   └── dwe.js              ← 동화기업 CORP_META + SYSTEM + DETAIL + NAV
    └── images/
```

---

## 파일 역할 분리 원칙

각 모듈은 **4개 파일**로 구성됩니다.

| 파일 | 역할 | 수정 빈도 |
|------|------|-----------|
| `[모듈].html` | UI + 렌더링 로직 + CSS | 거의 없음 |
| `data/tcode.js` | T-code 정의 전체 | T-code 추가/수정 시 |
| `data/dwe-diagrams.js` | SVG 다이어그램 함수 | 다이어그램 변경 시 |
| `data/dwe.js` | CORP_META + DETAIL + NAV | 프로세스 내용 변경 시 |

> **왜 분리하는가?**
> 법인 전환 시 다이어그램과 절차가 함께 바뀌어야 합니다.
> `dwe-diagrams.js`와 `dwe.js`를 함께 교체하면 법인별 다이어그램과 절차를 독립적으로 관리할 수 있습니다.

---

## 법인별 데이터 구조

```
pp/data/
├── tcode.js            ← 모든 법인 공통 T-code
├── dwe-diagrams.js     ← 동화기업 다이어그램
├── dwe.js              ← 동화기업 절차/메뉴
├── corp-b-diagrams.js  ← 법인B 다이어그램 (다를 때만 생성)
└── corp-b.js           ← 법인B 절차/메뉴 (다른 부분만 override)
```

**법인 전환 로직:**
```javascript
// 법인 선택 시 세 파일을 병렬 로드
Promise.all([
  loadScript('./data/tcode.js'),
  loadScript(`./data/${corpId}-diagrams.js`)
    .catch(() => loadScript('./data/dwe-diagrams.js')),  // 없으면 동화기업 다이어그램 사용
  loadScript(`./data/${corpId}.js`)
])
```

**드롭다운 value 규칙:**
- 동화기업: `value="dwe"`
- 법인B: `value="corp-b"`

**법인B 파일 구조 (다른 부분만 작성):**
```javascript
// corp-b.js
const CORP_META = { id: "corp-b", name: "법인B", plant: "B100" };
DETAIL["생산 계획 관리"] = { /* 법인B 전용 프로세스 */ };
const NAV = [ /* 법인B 메뉴 구조 */ ];
```

---

## 모듈별 작성 현황

| 모듈 | 설명 | 상태 | 카드 순서 |
|------|------|------|-----------|
| MM | 자재관리 | 진행 중 | 1 |
| PP | 생산관리 | 진행 중 | 2 |
| SD | 영업관리 | 작성 예정 | 3 |
| FI | 재무회계 | 작성 예정 | 4 |
| HR | 인사관리 | 작성 예정 | 5 |

> 모듈 카드 순서는 업무 흐름(MM → PP → SD → FI → HR) 기준

---

## 초기 진입 화면

모듈 진입 시 **첫 번째 메뉴 항목이 자동으로 활성화**됩니다.

- MM: `01. Overview → 전체 시스템 구성도`
- PP: `01. 시작하기 → 전체 시스템 구성도`
- 이후 모듈도 동일하게 첫 번째 항목 자동 활성화

---

## 향후 폴더 구조 (모듈 추가 및 공통화 시)

```
Dongwha-SCM/
│
├── shared/                     ← 전 모듈 완성 후 분리 예정
│   ├── common.css              ← 공통 CSS (현재는 각 [모듈].html에 포함)
│   └── tcodes.js               ← 모듈 간 공통 T-code (MB52, ME51N 등)
│
├── mm/
├── pp/
├── sd/
├── fi/
└── hr/
```

> **공통화 시점:** 모든 모듈 작성 완료 후 중복 T-code와 CSS를 shared로 추출

---

## 이미지 파일 관리 규칙

| 항목 | 규칙 |
|------|------|
| 저장 위치 | `[모듈]/images/[T-code명]/` |
| 파일명 | `step1.png`, `step2.png`, ... |
| 파일 형식 | PNG 권장 |
| 업로드 방법 | GitHub → Add file → Upload files → 폴더째 드래그 |

---

## GitHub 운영 가이드

### 1. 기존 파일 수정하기

```
① 저장소에서 수정할 파일 클릭
   예) pp → data → tcode.js 클릭

② 우측 상단 연필(✏️) 아이콘 클릭

③ 내용 직접 수정

④ "Commit changes..." 버튼 클릭 → 커밋 메시지 입력
```

### 2. 커밋 메시지 규칙

```
[모듈] 변경 내용 요약

예시:
[PP] CK11N 단계별 가이드 추가
[MM] 구매요청 프로세스 다이어그램 수정
[공통] index.html 모듈 카드 순서 변경
```

### 3. 배포 상태 확인

파일 업로드 후 실제 웹사이트 반영까지 2-3분 소요됩니다.
Actions 탭에서 🟡 → ✅ 확인 후 접속하세요.

```
강력 새로고침: Ctrl + Shift + R (Mac: Cmd + Shift + R)
시크릿 창 접속: Ctrl + Shift + N
```

---

## 작업 로드맵

```
현재
  ✅ index.html (모듈 선택 허브)
  ✅ pp/ (PP 교안 진행 중)
  ✅ mm/ (MM 교안 진행 중)
  ✅ 파일 구조 리팩토링 (tcode / dwe / dwe-diagrams 분리)
  ✅ 교안작성 가이드 §9·§10 (claude.ai 의뢰 절차) 정비 완료
  ✅ 권장 워크플로우 §7.0 / 영역별 깊이 차등화 §9.3 / 모듈 가변성 §5.x 반영
  ✅ 의뢰서 간소화: 작성자는 모듈명·NAV만, 색상·팀·SYSTEM은 자동 결정 (§9.2)

다음 단계
  ⬜ SD · FI · HR 모듈 교안 작성 담당자에게 가이드 배포 및 의뢰 절차 가동
  ⬜ 각 모듈 1차 콘텐츠 수신 → GitHub 업로드 → 사이트 활성화
  ⬜ 회사 프로세스 보강 (§10.5 후속 의뢰 반복)
  ⬜ PP 나머지 페이지 작성 (생산실적, 기타출고, 마감관리)
  ⬜ MM 나머지 페이지 작성
  ⬜ 모든 모듈 완성 후 shared/ 공통화
```

---

작성일: 2026-05-08
최종수정: 2026-05-14
작성자: DONGWHA SCM팀
