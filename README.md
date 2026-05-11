[README.md](https://github.com/user-attachments/files/27581538/README.md)
# DONGWHA SCM 교안 프로젝트 구조 가이드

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
| SD | 영업관리 | 작성 예정 | 1 |
| MM | 자재관리 | 작성 예정 | 2 |
| PP | 생산관리 | 진행 중 | 3 |
| FI | 재무회계 | 작성 예정 | 4 |
| HR | 인사관리 | 작성 예정 | 5 |

> 모듈 카드 순서는 프로세스 흐름(SD → MM → PP → FI → HR) 기준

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

### 파일 업데이트
```
저장소 → 파일 클릭 → 연필(✏️) 아이콘
→ 내용 수정 → Commit changes
```

### 새 파일 추가
```
저장소 → Add file → Create new file
→ 파일명에 경로 포함 입력 (예: pp/data/corp-c.js)
→ 내용 입력 → Commit changes
```

### 커밋 메시지 규칙
```
[모듈] 변경 내용 요약

예시:
[PP] 생산실적(반복제조) 페이지 추가
[PP] 팀명 변경 - 사업관리팀→경영관리팀, ERP팀→SCM팀
[공통] index.html 모듈 카드 순서 변경
Add pp/images - CM01, MD04, MD61 스크린샷 추가
```

### Pages 배포 확인
```
저장소 → Actions 탭
→ 초록 체크 ✅: 배포 완료
→ 노란 동그라미 🟡: 배포 진행 중 (2-3분 소요)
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
