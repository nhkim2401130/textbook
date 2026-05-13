// ============================================================
// MM 모듈 T-code 정의
// ============================================================

const TCODE={
  /* === Overview 참조용 T-Code === */
  ME51N:{
    title:"구매요청 (PR) 생성",
    module:"MM-PUR",
    category:"구매요청",
    desc:"현업에서 자재 구매를 요청하는 PR(Purchase Requisition)을 생성하는 핵심 트랜잭션입니다. 원부재료(생산팀)·일반자재(요청부서) 모두 동일한 화면에서 생성하며, 구매그룹에 따라 릴리즈 전략이 달라집니다.",
    params:[
      {field:"Document Type (문서 유형)",desc:"구매요청 유형<br>• NB: 표준<br>• RV: 외주가공<br>• KA: 위탁",example:"NB",required:true},
      {field:"Material (자재번호)",desc:"요청 자재 코드 (자재마스터 등록 필수)",example:"R-100023",required:true},
      {field:"Quantity (수량)",desc:"요청 수량",example:"500",required:true},
      {field:"Delivery Date (납기일)",desc:"입고 희망일",example:"2026-06-15",required:true},
      {field:"Plant (플랜트)",desc:"인도 플랜트",example:"K143",required:true},
      {field:"Storage Location (저장위치)",desc:"인도 저장위치",example:"1000",required:true},
      {field:"Purchasing Group (구매그룹)",desc:"릴리즈 전략·승인선 결정 키",example:"K01",required:true},
      {field:"Account Assignment (계정지정)",desc:"계정지정 카테고리<br>• 공란: 재고용 (원부재료)<br>• K: 코스트센터 (일반자재)<br>• F: 오더",example:"K",required:false}
    ],
    steps:[
      { text:"<code>ME51N</code> 실행",
        img:"images/ME51N/step1.png",
        placeholder:"ME51N 초기 진입 화면 (PR 생성 빈 화면)",
        caption:"단계 1 — 초기 진입 화면" },
      "문서 유형 <strong>NB</strong> 선택",
      "Header 텍스트: 요청 사유·특이사항 입력",
      { text:"Item 라인: 자재번호 <strong>R-100023</strong>, 수량 <strong>500</strong>, 납기일 <strong>2026-06-15</strong>, 플랜트 <strong>K143</strong> 입력",
        img:"images/ME51N/step4.png",
        placeholder:"Item 라인 입력 완료 화면 (자재·수량·납기일·플랜트 채워진 상태)",
        caption:"단계 4 — Item 라인 입력 완료" },
      "구매그룹 및 계정지정(필요 시) 입력",
      { text:"저장(Ctrl+S) — PR 번호 채번 확인",
        img:"images/ME51N/step6.png",
        placeholder:"저장 후 PR 번호 채번된 메시지 화면 (하단 상태바)",
        caption:"단계 6 — 저장 후 PR 번호 채번" }
    ],
    tip:"자재마스터가 없는 일회성 구매는 자재번호 없이 Short Text + 계정지정 K(코스트센터)로 등록 가능합니다. 구매그룹에 따라 PR 생성 후 바로 PO로 넘어가는 경우도 있으니 그룹 설정에 유의하세요.",
    relatedTcodes:["ME53N","ZMMR010","ZMMR020","MM03"]
  },
  ME53N:{
    title:"구매요청 (PR) 조회",
    module:"MM-PUR",
    category:"구매요청",
    desc:"이미 생성된 PR을 읽기 전용으로 조회합니다. 릴리즈 상태, PO 전환 여부 확인 시 사용합니다.",
    params:[
      {field:"Purchase Requisition",desc:"조회할 PR 번호",example:"1000098765",required:true}
    ],
    steps:[
      { text:"<code>ME53N</code> 실행",
        img:"images/ME53N/step1.png",
        placeholder:"ME53N 초기 진입 화면 (PR 번호 입력 필드)",
        caption:"단계 1 — 초기 진입 화면" },
      "PR 번호 입력 후 Enter",
      { text:"Status 탭에서 릴리즈·PO 전환 상태 확인",
        img:"images/ME53N/step3.png",
        placeholder:"Status 탭 화면 (릴리즈 상태·PO 전환 여부 표시)",
        caption:"단계 3 — Status 탭 (핵심 화면)" },
      "Item Overview에서 라인별 진행 상태 확인"
    ],
    tip:"PR이 PO로 안 넘어가는 문의가 오면 ME53N의 Status 탭을 먼저 확인하세요. (릴리즈 미완료/계정지정 오류 등이 대부분 원인)",
    relatedTcodes:["ME51N","ZMMR010","ZMMR020"]
  },
  ZMMR010:{
    title:"구매요청 릴리즈 상태 확인 / 결재 상신",
    module:"MM (CBO)",
    category:"구매요청",
    desc:"동화기업 커스텀 프로그램으로, PR 릴리즈(승인) 상태를 확인하고 그린넷 결재로 상신하는 화면입니다. 위임전결 규정에 따라 결재선이 자동 지정됩니다.",
    params:[
      {field:"Plant (플랜트)",desc:"조회 대상 플랜트",example:"K143",required:true},
      {field:"PR 번호 / 작성자",desc:"PR 번호 또는 작성자 ID로 필터",example:"1000098765",required:false},
      {field:"릴리즈 상태",desc:"미릴리즈/릴리즈완료 필터",example:"미릴리즈",required:false}
    ],
    steps:[
      "<code>ZMMR010</code> 실행",
      { text:"Plant 및 조회 조건 입력 후 실행(F8)",
        img:"images/ZMMR010/step2.png",
        placeholder:"ZMMR010 조회 결과 리스트 (미릴리즈 PR 목록)",
        caption:"단계 2 — 조회 결과 리스트" },
      "결재 상신할 PR 선택",
      { text:"결재 상신 버튼 클릭 → 그린넷 결재 자동 생성",
        img:"images/ZMMR010/step4.png",
        placeholder:"결재 상신 버튼 클릭 후 그린넷 결재 생성 화면",
        caption:"단계 4 — 결재 상신 (CBO 핵심 화면)" },
      "결재 완료 후 SAP에서 릴리즈 상태 자동 업데이트"
    ],
    tip:"그린넷 결재의 '자재구입품의' 문서가 자동 생성되며, 승인되면 PR 릴리즈가 완료되어 구매팀이 PO 전환 가능합니다.",
    relatedTcodes:["ME51N","ME53N","ZMMR020"]
  },
  ZMMR020:{
    title:"구매요청 진행상태 조회 (PR/PO 통합)",
    module:"MM (CBO)",
    category:"구매요청",
    desc:"PR이 PO로 전환되었는지, 입고가 진행되었는지 한 화면에서 통합 조회하는 커스텀 리포트입니다.",
    params:[
      {field:"Plant",desc:"플랜트",example:"K143",required:true},
      {field:"Material / Vendor / 작성자",desc:"조회 조건 (선택)",example:"R-100023",required:false},
      {field:"기간",desc:"PR 작성일 기간",example:"2026-05-01~2026-05-31",required:false}
    ],
    steps:[
      "<code>ZMMR020</code> 실행",
      { text:"조회 조건 입력 후 실행(F8)",
        img:"images/ZMMR020/step2.png",
        placeholder:"ZMMR020 조회 조건 입력 화면 (Plant·기간·자재 등)",
        caption:"단계 2 — 조회 조건 입력" },
      { text:"PR → PO → GR → IV 단계별 진행 상태 확인",
        img:"images/ZMMR020/step3.png",
        placeholder:"PR→PO→GR→IV 통합 결과 리스트 (단계별 컬럼 배치)",
        caption:"단계 3 — 통합 진행 상태 결과" },
      "이상 건은 더블클릭으로 상세 진입"
    ],
    tip:"파워유저 문의 응대 시 가장 먼저 ZMMR020에서 진행 상태를 확인하면 어느 단계에서 막혔는지 빠르게 파악됩니다.",
    relatedTcodes:["ME51N","ME53N","ZMMR010"]
  },
  ME21N:{title:"구매발주 (PO) 생성",module:"MM-PUR",category:"구매관리",desc:"승인된 PR을 기반으로 벤더에게 보낼 PO(Purchase Order)를 생성합니다.",steps:["{ME21N} 실행 또는 ME57에서 PR 참조","벤더 선택, 자재·수량·단가 확인","인도조건·결제조건 입력","저장 후 PO 번호 발급"],tip:"PR 참조로 만들면 요청 이력이 자동으로 연결되어 추적이 쉽습니다."},
  MIGO:{title:"입고·출고·이전전기 (자재문서)",module:"MM-IM",category:"재고관리",desc:"자재의 모든 이동(입고/출고/이전)을 처리하는 통합 트랜잭션입니다.",steps:["{MIGO} 실행","트랜잭션 종류 선택 (Goods Receipt / Issue / Transfer)","참조 문서 (PO·예약오더 등) 입력","자재·수량·이동유형 확인","저장 후 자재문서 번호 발급"],tip:"이동유형 선택이 회계처리에 직결되므로 신중하게 선택하세요."},
  MIRO:{title:"송장 입력 (IV)",module:"MM-IV",category:"구매관리",desc:"공급업체의 인보이스를 시스템에 등록하고 PO·GR과 매칭(3-Way Match)합니다.",steps:["{MIRO} 실행","PO 번호 참조","인보이스 일자·금액·세금 입력","자재 라인별 수량·금액 매칭 확인","저장 → 회계전표 자동 발생"],tip:"PO·GR과 차이가 있으면 자동 보류되며 차이 사유를 해소해야 처리됩니다."},
  MB52:{title:"현재 재고 조회",module:"MM-IM",category:"재고관리",desc:"자재의 현재 시점 재고를 Plant·Storage Location별로 조회합니다.",steps:["{MB52} 실행","Material/Plant/Storage Location 입력","실행 → 가용·품질보류·보류 재고 확인"],tip:"PR 생성 전 재고 확인용으로 가장 많이 쓰입니다."},
  MB51:{title:"자재 이력 조회",module:"MM-IM",category:"재고관리",desc:"기간 내 자재의 모든 입출고·이동 트랜잭션을 시간순으로 조회합니다.",steps:["{MB51} 실행","Material/Plant/기간 입력","이동유형 필터링 (선택)","실행 → 트랜잭션 리스트 확인"],tip:"재고 차이 발생 시 원인 추적의 핵심 도구입니다."},
  MM03:{
    title:"자재마스터 조회",
    module:"MM-MD",
    category:"마스터 데이터",
    desc:"등록된 자재의 기본 데이터·구매·MRP·회계 등 모든 View를 조회하는 표준 트랜잭션입니다. 신규 자재가 정상 등록됐는지, 삭제 플래그가 설정돼 있는지 등 자재 상태 확인의 출발점입니다.",
    params:[
      {field:"Material (자재번호)",desc:"조회할 자재 코드",example:"R-100023",required:true},
      {field:"Views",desc:"조회할 뷰 선택 (Basic Data / Purchasing / MRP / Accounting 등)",example:"Basic·Purchasing·MRP1",required:true},
      {field:"Plant",desc:"플랜트 (Plant-level 뷰 조회 시)",example:"K143",required:false},
      {field:"Storage Location",desc:"저장위치 (저장위치별 뷰 조회 시)",example:"1000",required:false}
    ],
    steps:[
      "<code>MM03</code> 실행",
      "자재 번호 <strong>R-100023</strong> 입력 후 Enter",
      "조회할 View 선택 (Basic Data, Purchasing, MRP, Accounting 등)",
      "Plant <strong>K143</strong>·Storage Location <strong>1000</strong> 입력",
      "각 탭에서 데이터 확인 (편집 불가)"
    ],
    tip:"문의 응대 시 가장 먼저 MM03으로 자재 상태(삭제 플래그, MRP Type, 조달유형)를 확인하면 원인 파악이 빠릅니다. 변경이 필요하면 MM02를 사용하세요.",
    relatedTcodes:["ME51N","ZMMR020"]
  },

  /* === 02. 마스터 데이터 - BP === */
  ZMMR065:{title:"벤더마스터 자동 생성·변경 (그린넷 결재 연계)",module:"MM (CBO)",category:"마스터 데이터",desc:"그린넷 결재가 승인된 벤더 요청 문서를 받아 SAP 벤더마스터에 자동으로 반영하는 커스텀 프로그램입니다. 결재 승인 후 최대 5분 이내에 자동 실행됩니다.",steps:["결재 승인 후 자동 트리거 — 별도 실행 없음","결재 문서의 요청 정보 (Role, BP Group, General Data 등) 를 SAP에 매핑","BP 마스터 자동 생성 또는 변경 처리","결과를 업무서비스의 BP 요청 현황(상태=Completed)에 반영"],tip:"수동 실행이 필요한 경우(자동 처리 실패 시) SCM팀에서 ZMMR065를 직접 실행해 보정합니다."},
  ZMMR066:{title:"벤더 요청 문서 검증·관리",module:"MM (CBO)",category:"마스터 데이터",desc:"그린넷 결재로 들어온 벤더 요청 문서를 검증하고 오류 발생 시 SCM팀이 수정·재처리하는 커스텀 프로그램입니다.",steps:["요청 문서 목록 조회 (상태별 필터)","요청 정보 검증 (BP Group · Role · 필수값)","오류 발생 시 수정 후 재처리","처리 결과 로그 확인"],tip:"ZMMR065가 자동 실패한 건은 ZMMR066에서 사유를 확인하고 보정 후 재실행하세요."}
};
