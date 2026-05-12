# DONGWHA SCM 교안 운영 구조 가이드

> GitHub Pages 기반 웹서버 운영을 전제로 한 폴더 구조 및 파일 관리 가이드입니다.

---

## 배포 환경

| 항목 | 내용 |
|------|------|
| 호스팅 | GitHub Pages (Public 저장소) |
| 저장소 | https://github.com/Yoonjin-Park/Dongwha-SCM |
| 접속 URL | https://Yoonjin-Park.github.io/Dongwha-SCM/ |
| 관리 주체 | DONGWHA SCM팀 |

---

## 현재 폴더 구조

```
Dongwha-SCM/
│
├── index.html                  ← 모듈 선택 허브 (입구 페이지)
├── README.md                   ← 프로젝트 구조 가이드 (이 파일)
│
└── pp/                         ← PP 모듈
    ├── pp.html                 ← PP 교안 (UI + 렌더링 로직)
    ├── data/
    │   ├── dongwha.js          ← 동화기업 데이터 (TCODE, DETAIL, NAV)
    │   └── corp-b.js           ← 법인B 데이터 (샘플)
    └── images/
        ├── CM01/
        ├── MD04/
        └── MD61/
```

---

## 모듈별 작성 현황

| 모듈 | 설명 | 상태 | 카드 순서 |
|------|------|------|------|
| MM | 자재관리 | 작성 예정 | 1 |
| PP | 생산관리 | 진행 중 | 2 |
| SD | 영업관리 | 작성 예정 | 3 |
| FI | 재무회계 | 작성 예정 | 4 |
| HR | 인사관리 | 작성 예정 | 5 |

> 모듈 카드 순서는 업무 흐름(MM → PP → SD → FI → HR) 기준

---

## 향후 폴더 구조 (모듈 추가 시)

```
Dongwha-SCM/
│
├── index.html
├── README.md
│
├── shared/                     ← 전 모듈 공통 리소스 (추후 분리 예정)
│   ├── common.css
│   ├── common.js
│   └── images/                 ← T-code별 공통 이미지
│       ├── MD04/
│       ├── ME51N/
│       └── ...
│
├── sd/
│   ├── sd.html
│   ├── data/dongwha.js
│   └── images/
│
├── mm/
│   ├── mm.html
│   ├── data/dongwha.js
│   └── images/
│
├── pp/
│   ├── pp.html
│   ├── data/
│   │   ├── dongwha.js
│   │   └── corp-b.js
│   └── images/
│
├── fi/
└── hr/
```

---

## 법인별 데이터 구조

각 모듈은 **UI(pp.html)와 데이터(data/*.js)를 분리**하여 법인별 프로세스 차이를 관리합니다.

```
pp/
├── pp.html          ← UI + 렌더링 로직 (건드릴 일 거의 없음)
└── data/
    ├── dongwha.js   ← 동화기업 전체 데이터
    └── corp-b.js    ← 법인B (다른 프로세스만 override)
```

**법인 추가 시 할 일:**
1. `data/corp-c.js` 파일 생성
2. `pp.html` 드롭다운에 옵션 한 줄 추가

```html
<option value="corp-c">법인C</option>
```

---

## 이미지 파일 관리 규칙

| 항목 | 규칙 |
|------|------|
| 저장 위치 | `[모듈]/images/[T-code명]/` |
| 파일명 | `step1.png`, `step2.png`, ... |
| 파일 형식 | PNG 권장 |
| 업로드 방법 | GitHub → Add file → Upload files → 폴더째 드래그 |
| 공통 이미지 | 추후 `shared/images/`로 통합 예정 |

---

## GitHub 운영 가이드

### 1. 기존 파일 수정하기

교안 내용을 변경할 때 가장 많이 쓰는 방법입니다.

```
① 저장소 메인에서 수정할 파일 클릭
   예) pp → data → dongwha.js 클릭

② 우측 상단 연필(✏️) 아이콘 클릭

③ 내용 직접 수정

④ 우측 상단 "Commit changes..." 버튼 클릭

⑤ 커밋 메시지 입력 후 "Commit changes" 클릭
```

---

### 2. 새 파일 추가하기

새 모듈 교안이나 데이터 파일을 추가할 때 사용합니다.

```
① 저장소 메인에서 "Add file" → "Create new file" 클릭

② 파일명 입력창에 경로 포함해서 입력
   예) mm/data/dongwha.js
   (슬래시(/) 입력 시 폴더가 자동 생성됨)

③ 파일 내용 입력

④ "Commit changes..." 버튼 클릭 → 커밋 메시지 입력 → 완료
```

---

### 3. 이미지 폴더째 업로드하기

T-code 화면 캡처 이미지를 올릴 때 사용합니다.

```
① 로컬에서 폴더 구조 먼저 준비
   예) images/MD04/step1.png, images/MD04/step2.png

② 저장소에서 "Add file" → "Upload files" 클릭

③ 준비한 폴더를 드래그 앤 드롭
   (Chrome 브라우저에서만 폴더 드래그 가능)

④ "Commit changes" 클릭
```

---

### 4. 배포 상태 확인하기

파일을 올린 후 실제 웹사이트에 반영되기까지 2-3분이 걸립니다.
배포 진행 상태는 Actions 탭에서 확인할 수 있습니다.

```
① 저장소 상단 "Actions" 탭 클릭

② 최신 워크플로우 항목 클릭

③ 상태 확인
   🟡 노란 동그라미  → 배포 진행 중 (잠시 기다리기)
   ✅ 초록 체크      → 배포 완료 (URL 접속 가능)
   ❌ 빨간 X        → 배포 실패 (파일 오류 확인 필요)
```

---

### 5. 변경 내용이 반영됐는지 확인하기

배포 완료 후에도 브라우저 캐시 때문에 이전 내용이 보일 수 있습니다.

```
방법 1. 강력 새로고침
   Windows: Ctrl + Shift + R
   Mac: Cmd + Shift + R

방법 2. 시크릿 창(프라이빗 창)으로 접속
   Chrome: Ctrl+Shift+N (Mac: Cmd+Shift+N)
   → 캐시 없이 최신 내용 확인 가능
```

---

### 6. 커밋 메시지 규칙

```
[모듈] 변경 내용 요약

예시:
[PP] 생산실적 관리 페이지 추가
[PP] 팀명 변경 - 사업관리팀→경영관리팀, ERP팀→SCM팀
[공통] index.html 모듈 카드 순서 변경 (MM→PP→SD→FI→HR)
Add pp/images - CM01, MD04, MD61 스크린샷 추가
Update README - 운영 가이드 내용 추가
```

---

### 7. 이전 버전으로 되돌리기

실수로 잘못 올렸을 때 이전 버전을 확인하거나 복원할 수 있습니다.

```
① 저장소에서 해당 파일 클릭

② 우측 상단 "History" 클릭
   → 해당 파일의 모든 변경 이력 목록 표시

③ 되돌아가고 싶은 시점의 커밋 클릭

④ 우측 상단 "<>" 아이콘 클릭
   → 해당 시점의 파일 내용 확인 가능

⑤ 복원하려면 해당 내용을 복사 → 현재 파일에 붙여넣기 → Commit
```

---

## 작업 로드맵

```
현재
  ✅ index.html (모듈 선택 허브)
  ✅ pp/pp.html (PP 교안 진행 중)
  ✅ GitHub Pages 배포

다음 단계
  ⬜ PP 나머지 페이지 작성 (생산실적, 기타출고, 마감관리)
  ⬜ shared/images 구조로 이미지 통합
  ⬜ MM → SD → FI → HR 순서로 교안 작성
  ⬜ 도메인 설정 (IT팀 협의)
```

---

작성일: 2026-05-11
최종수정: 2026-05-11
작성자: DONGWHA SCM팀
