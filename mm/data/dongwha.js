// ============================================================
// 동화기업 MM 모듈 데이터
// 수정: 이 파일만 편집하세요
// ============================================================

const CORP_META = {
  id: "dongwha",
  name: "동화기업",
  plant: "K143"
};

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

/* ====================================================================
 *  SYSTEM — 외부 시스템 사용자 매뉴얼 (T-Code와 별개 형식)
 *  업무서비스 BP, MRO, 그린넷 등 ERP 외부 시스템의 사용 절차를
 *  T-Code와 유사한 클릭 → 상세 페이지 형태로 제공
 * ==================================================================== */
const SYSTEM={
  /* ============================================================
   * [1] 업무서비스 BP — 조회 (BP 코드 관리에서 등록 여부 확인)
   * ============================================================ */
  "업무서비스 BP — 조회":{
    title:"업무서비스 BP — 구매처 조회",
    subtitle:"BP 코드 관리 — 신규 등록 전 중복 확인",
    overview:"신규 벤더 등록 또는 변경/확장 요청 전에 <strong>먼저 SAP에 동일 벤더가 이미 등록되어 있는지 확인</strong>하는 단계입니다. 검색 결과에 일치 정보가 없으면 신규 생성, 있으면 변경/확장으로 분기합니다.",
    accessPath:["GreenNet","Approval & Service","업무서비스","ERP","Master Data","BP 코드 관리"],
    tip:"로그인 정보는 SAP 접속정보와 동일하게 입력합니다. ERP 메뉴 하단의 \"BP 코드 관리\" 타일에서 시작하세요.",

    /* BP Role / BP Group 핵심 개념 — 조회·생성에 모두 필요한 분류 기준 */
    concepts:[
      {title:"BP Role (4가지)",
       html:`BP에 등록된 역할로, 고객처/구매처 별 아래 Role을 사용해 조회·생성합니다.
        <table class="field-table" style="margin-top:8px">
          <tbody>
            <tr><td>FI 고객</td><td>Customer 회계처리 / 기타 매출 프로세스</td></tr>
            <tr><td>고객</td><td>Customer 영업오더 프로세스</td></tr>
            <tr><td>FI 공급업체</td><td>Vendor 일반 비용 처리 프로세스</td></tr>
            <tr><td>공급업체</td><td>Vendor 구매오더 프로세스</td></tr>
          </tbody>
        </table>`},
      {title:"BP Group (3가지)",
       html:`구매처의 사업자 유형을 구분하는 그룹입니다.
        <table class="field-table" style="margin-top:8px">
          <tbody>
            <tr><td>1000 (개인)</td><td>일반 개인 (사업자 제외)</td></tr>
            <tr><td>1100 (사업자)</td><td>사업자 번호가 발행된 개인 또는 법인</td></tr>
            <tr><td>1200 (관공서 및 기타)</td><td>관공서 등 그 외</td></tr>
          </tbody>
        </table>`}
    ],

    /* 검색 절차 */
    steps:[
      {
        num:"Step",title:"BP 조회 검색 조건",
        menuPath:"ERP → Master Data → BP 코드 관리",
        desc:"기본 검색 조건을 입력하여 기존 등록 여부를 확인합니다. Supplier 컬럼에 업체명을 입력하면 해당 검색어를 포함하는 거래처 목록이 조회됩니다.",
        bullets:[
          "<strong>Business Partner</strong> — 7자리 BP 코드",
          "<strong>Customer</strong> — 기존 Customer 코드 또는 신규 BP 코드 입력 조회",
          "<strong>Supplier</strong> — 기존 Vendor 코드 또는 신규 BP 코드 입력 조회",
          "<strong>BP Role</strong> — FI고객 / 고객 / FI공급업체 / 공급업체 중 선택",
          "검색어 입력 → 실행 버튼 → 화살표 버튼으로 등록된 상세 정보 확인 가능"
        ]
      }
    ],

    /* 다음 단계 안내 */
    extraSteps:[
      {
        num:"→",title:"조회 결과에 따른 다음 단계",
        desc:"조회 결과에 따라 신규 등록 또는 변경/확장 요청으로 분기합니다.",
        bullets:[
          "<strong>일치 정보 없음</strong> → [업무서비스 BP — 요청문서 작성] · Case #1 신규 생성 요청",
          "<strong>기존 구매처가 있고 정보 변경/확장 필요</strong> → [업무서비스 BP — 요청문서 작성] · Case #2",
          "<strong>고객처(Customer)는 있고 구매처 Role 추가</strong> → [업무서비스 BP — 요청문서 작성] · Case #3"
        ]
      }
    ],

    scmTip:"SCM팀(MM담당) 관점: 사용자가 자주 묻는 질문 — \"왜 신청이 반려됐나요?\" 의 1순위 원인은 <strong>중복 등록</strong>입니다. 사용자에게 BP 코드 관리에서 사업자등록번호로 먼저 검색하도록 안내하세요. 사업자번호가 같은데 업체명만 다른 경우(법인명 변경 등)도 \"신규\"가 아닌 \"변경\" 요청이 맞습니다."
  },

  /* ============================================================
   * [2] 업무서비스 BP — 요청문서 작성 (신규 / 변경 / 확장)
   * ============================================================ */
  "업무서비스 BP — 요청문서 작성":{
    title:"업무서비스 BP — 구매처 요청문서 작성",
    subtitle:"신규 생성 · 변경 · 확장 — 3가지 케이스",
    overview:"조회 단계에서 결정한 분기에 따라 신규 생성(Case #1), 기존 구매처 변경/확장(Case #2), 고객처를 구매처로 Role 확장(Case #3) 중 하나로 진행합니다. 입력 완료 후 저장하면 그린넷 결재 양식이 자동 연동되며, 결재 승인 후 5분 이내 [ZMMR065]가 SAP 벤더마스터에 자동 반영합니다.",
    accessPath:["BP 코드 관리","Create 버튼"],
    tip:"Case #1 신규 생성 화면이 가장 입력 항목이 많습니다. 변경/확장(Case #2/#3)은 기본 정보가 자동으로 채워진 상태에서 시작합니다.",

    /* 케이스별 분기 */
    cases:[
      {
        num:"Case #1",title:"BP 신규 생성 요청",
        desc:"조회된 결과에 일치 정보가 없는 경우, BP 코드 관리 초기 화면에서 <strong>Create</strong> 버튼을 선택하여 신규 등록을 요청합니다. 거래처 등록 신청서·적격수급인 평가서 관련 공지가 팝업으로 제시됩니다. 아래 모킹 이미지의 노란 번호 마커가 단계 번호와 매칭됩니다.",
        mockups:[
          {id:"bpCreate1",caption:"Screen ① — Req. Info 탭 + General Data + Contacts (단계 1~3)"},
          {id:"bpCreate2",caption:"Screen ② — Payment Data + Company Data + Purchasing Data (단계 4~6)"}
        ],
        steps:[
          {n:1,title:"Req. Info 탭 — 헤더 정보 입력",
           desc:`접속한 사용자 정보 기준으로 Company가 자동 제시됩니다. Role · BP Group · Title은 필수입니다.`,
           fieldTable:[
             {f:"Company",req:false,d:"사용자 주 소속 회사코드 (자동 — 예: K100)"},
             {f:"Role",req:true,d:"구매처(일반비용) / 구매처(구매오더 사용)"},
             {f:"BP Group",req:true,d:"1000(개인) / 1100(사업자) / 1200(관공서·기타)"},
             {f:"Title",req:true,d:"요청 제목"},
             {f:"Req. No.",req:false,d:"문서 저장 시 자동 생성"},
             {f:"Req. Type",req:false,d:"CREATE(C) — 자동 표기 (수정불가)"},
             {f:"Requestor",req:false,d:"접속 사용자 명 (자동)"}
           ]},
          {n:2,title:"General Data — Partner 정보",
           desc:"파트너명·사업자번호·대표자명 등 기본 정보를 입력합니다. 사업자(BP Group=1100)인 경우 우측 컬럼의 등록번호와 대표자/업태/업종이 모두 필수입니다.",
           fieldTable:[
             {f:"파트너 명1",req:true,d:"업체명 (Local 언어)"},
             {f:"파트너 명2",req:false,d:"업체명 (보조)"},
             {f:"파트너 명3·4 (Global)",req:false,d:"영문 업체명"},
             {f:"검색어",req:false,d:"파트너 검색 시 사용할 명칭"},
             {f:"개인 주민번호",req:"cond",d:"원천징수 대상 일반 개인인 경우 필수"},
             {f:"사업자 등록번호",req:"cond",d:"국내 사업자 — \"-\" 제외 10자리"},
             {f:"법인 등록번호",req:"cond",d:"국내 법인 — \"-\" 제외 13자리"},
             {f:"대표자명 / 업태 / 업종",req:"cond",d:"사업자(BP Group=1100)인 경우 모두 필수"}
           ]},
          {n:3,title:"Contacts — 주소 및 연락처",
           desc:"국가는 필수입니다. <strong>시/도명(City/Province) 미입력 시 해외송금이 불가</strong>하므로 해외 거래처는 반드시 입력해야 합니다.",
           fieldTable:[
             {f:"국가",req:true,d:"F4 검색 — 예: KR"},
             {f:"지역 / 우편번호",req:false,d:"-"},
             {f:"시/도명 (City/Province)",req:"cond",d:"해외송금 대상은 필수"},
             {f:"전화·휴대폰·팩스·이메일",req:false,d:"선택 입력"}
           ]},
          {n:4,title:"Payment Data 탭 — 계좌 정보",
           desc:"팝업에서 국가·은행 코드를 조회하여 선택합니다.",
           bullets:[
             "<strong>은행국가</strong> — 팝업에서 국가 조회 후 선택",
             "<strong>은행 키</strong> — 팝업에서 은행 목록 선택",
             "<strong>계좌번호 / 계좌명의</strong> — 직접 입력"
           ]},
          {n:5,title:"Company Data 탭 — 세금 / 하도급 / 용역",
           desc:"원천세·하도급·용역 대상 여부에 따라 입력 항목이 달라집니다.",
           fieldTable:[
             {f:"원천세 세금코드",req:"cond",d:"원천세 거래처인 경우 필수 (팝업 선택)"},
             {f:"수령인유형",req:"cond",d:"원천세 거래처인 경우 필수 (팝업 선택)"},
             {f:"하도급구분",req:false,d:"기본 \"일반\" — 대상 여부 확인 후 변경"},
             {f:"용역 대상",req:false,d:"기본 \"비대상\" — 대상 선택 시 적격수급인평가서 첨부 필수"}
           ]},
          {n:6,title:"Purchasing Data — Role이 구매오더인 경우 필수",
           desc:"<strong>Role을 \"구매처(구매오더 사용)\"로 선택한 경우에만 활성화</strong>되며, 이 경우 거래통화는 필수 입력입니다.",
           fieldTable:[
             {f:"거래통화",req:true,d:"필수 (예: KRW)"},
             {f:"인도조건",req:"cond",d:"수입 거래처인 경우 필수 (팝업에서 코드 선택)"},
             {f:"Expand Check",req:false,d:"주 회사 외 타 회사 확장이 필요하면 Select Company에서 추가 (다중 선택 가능)"}
           ]},
          {n:7,title:"Att File — 증빙 문서 첨부",
           desc:"우측 상단 <strong>Att File</strong> 메뉴에서 관련 증빙을 모두 첨부합니다.",
           bullets:[
             "<strong>업체등록 신청서</strong> (개인정보·신용정보 제공 및 활용동의서 포함)",
             "<strong>사업자</strong>: 법인 등기부 등본, 사업자 등록증 사본",
             "<strong>개인</strong>: 주민등록 초본, 주민등록증 사본",
             "<strong>해외업체</strong>: Business License, 계약서 또는 Invoice",
             "<strong>계좌사본</strong>",
             "<strong>적격수급인 평가 대상</strong>: 적격수급인평가서"
           ]},
          {n:8,title:"저장 → 그린넷 결재 상신",
           desc:"증빙 첨부 완료 후 우측 상단의 <strong>저장</strong> 버튼을 누르면 요청 정보가 저장되고 <strong>Vendor Request 결재 양식이 연동</strong>됩니다. 연동 정보를 확인 후 그린넷 결재 상신 버튼을 누릅니다. 위임 전결은 자동 지정되며, 필요 시 합의·참조선을 추가할 수 있습니다."}
        ]
      },
      {
        num:"Case #2",title:"BP 변경/확장 요청 — 기존 구매처",
        desc:"기존 구매처의 정보 변경 또는 확장이 필요한 경우입니다. 기 등록된 BP 코드를 필수 선택하여 변경 입력 화면으로 이동합니다.",
        steps:[
          {n:1,title:"대상 BP 선택 → 변경 메뉴",
           desc:"BP 선택 시 상세 정보 조회 화면으로 이동합니다. 변경 요청 정보 입력을 위해 \"변경\" 메뉴를 선택합니다."},
          {n:2,title:"Role 추가 또는 정보 변경",
           desc:"선택한 BP에 등록된 Role은 \"변경\"으로, 신규 생성 가능한 Role은 \"신규\"로 표기됩니다. 예: 기존 구매처에 구매오더 사용 Role을 추가하려면 <strong>구매처(구매오더사용) – 신규</strong> Role을 선택합니다."},
          {n:3,title:"변경 가능 항목 입력",
           desc:"변경 가능한 정보는 영역별로 활성화되어 수정할 수 있습니다.",
           bullets:[
             "구매처 명",
             "구매처 주소",
             "연락처 정보 (전화·휴대폰·이메일)",
             "대표자명",
             "업태 / 업종",
             "하도급구분"
           ]},
          {n:4,title:"계좌 정보 변경 또는 추가",
           desc:"기존 계좌 정보 변경은 조회된 라인에서 직접 수정 후 저장. 신규 계좌 추가는 <strong>Add</strong> 버튼을 선택해 정보 입력."},
          {n:5,title:"회사코드 확장 (선택)",
           desc:"기본 정보 변경 없이 회사코드만 확장이 필요한 경우 Select Company 목록에서 대상 회사를 선택합니다."},
          {n:6,title:"증빙 첨부 → 저장 → 결재 상신",
           desc:"변경사항 증빙을 첨부 후 저장하면 결재 창이 연동됩니다. 결재 상신·승인 후 SAP 변경 처리가 진행됩니다."}
        ]
      },
      {
        num:"Case #3",title:"BP 변경/확장 요청 — 고객처 → 구매처 Role 확장",
        desc:"기존에 고객처(Customer)로 등록된 BP 코드를 구매처로 확장하는 경우입니다. 기 등록된 Customer 코드를 필수 선택하여 변경 입력 화면으로 이동합니다.",
        steps:[
          {n:1,title:"확장 대상 Customer 코드 조회 → 상세 페이지 이동"},
          {n:2,title:"구매처로 사용할 Role 선택",
           desc:"구매처(일반비용) 또는 구매처(구매오더 사용) 중 선택"},
          {n:3,title:"General Data·Contacts — 자동 제시 + 추가 입력",
           desc:"기존 등록 내용이 자동 제시되며, 변경이 필요한 정보는 추가 입력합니다."},
          {n:4,title:"지급 계좌 정보 추가",
           desc:"구매처용 지급 계좌 정보를 추가 입력합니다."},
          {n:5,title:"하도급/용역 대상 여부 확인",
           desc:"하도급구분 — 기본 \"일반\". 용역 대상 — 기본 \"비대상\", 대상 선택 시 적격수급인평가서 첨부 필수."},
          {n:6,title:"증빙 첨부 → 저장 → 결재 상신",
           desc:"신규 요청과 동일하게 결재 창이 연동됩니다. 결재 상신·승인 후 SAP 확장 처리가 가능합니다."}
        ]
      }
    ],

    scmTip:"SCM팀(MM담당) 관점: 결재 승인 후 [ZMMR065]가 자동으로 SAP 벤더마스터에 반영합니다. 자동 처리 실패 시에만 [ZMMR066]에서 검증하여 수정·재처리하면 됩니다. 사용자에게는 \"신규 BP 코드는 결재 완료 후 5분 이내 발급\"이라고 안내하세요."
  },

  /* ============================================================
   * [3] 업무서비스 BP — 상태 조회 (BP Request Status + 재상신)
   * ============================================================ */
  "업무서비스 BP — 상태 조회":{
    title:"업무서비스 BP — 요청문서 상태 조회",
    subtitle:"BP Request Status — 진행 상태 확인 및 결재 전 재상신",
    overview:"작성한 신규/변경 요청문서의 진행 상태를 조회하고, 결재 상신 전이라면 정보를 수정하여 재상신할 수 있습니다. 최종 처리가 완료되면 그린넷으로 \"구매처 요청문서 완료\" 알림 메일이 전송되며, 완료된 요청문서를 조회하면 실제로 등록된 BP 코드를 확인할 수 있습니다.",
    accessPath:["GreenNet","Approval & Service","업무서비스","ERP","Master Data","BP Request Status"],

    steps:[
      {
        num:"Step",title:"검색 조건 입력",
        menuPath:"ERP → Master Data → BP Request Status",
        desc:"사용자 접속 정보를 기준으로 Company Code와 Requestor가 자동 제시됩니다. Request Date·Request No로 추가 검색이 가능합니다.",
        bullets:[
          "<strong>Company Code</strong> — 사용자 접속 정보 기준 자동 제시",
          "<strong>Request Date</strong> — 요청문서 작성일 기준 검색",
          "<strong>Request No</strong> — 요청문서 번호",
          "<strong>Requestor</strong> — 사용자 접속 정보 기준 자동 제시"
        ]
      }
    ],

    /* 4가지 Status */
    extraSteps:[
      {
        num:"Status",title:"진행 상태 4단계",
        desc:"조회 결과에 표시되는 Status 값과 의미입니다.",
        statusTable:[
          {key:"req",label:"Requested",d:"요청 문서 저장 상태로 승인자에게 알림이 전달된 상태"},
          {key:"appr",label:"Approved (1st)",d:"그린넷 결재 문서가 승인된 상태"},
          {key:"compl",label:"Completed",d:"요청문서 생성·변경 완료 처리 상태 — [ZMMR065]가 SAP에 자동 반영 완료"},
          {key:"rej",label:"Rejected",d:"요청문서가 반려된 상태"}
        ],
        note:"Completed 상태가 되면 그린넷으로 알림 메일이 전송되며, 해당 요청문서를 다시 조회하면 실제 시스템에 등록된 구매처 코드를 확인할 수 있습니다."
      },
      {
        num:"+",title:"BP 요청 문서 변경 재상신 — 결재 상신 전 한정",
        desc:"신규/변경 요청 작성 후 <strong>결재 문서 상신 전</strong> 작성한 정보의 수정이 필요한 경우 문서를 변경할 수 있습니다.",
        bullets:[
          "BP Request Status 메뉴에서 <strong>Requested 상태</strong> 문서 조회 후 대상 Request 상세 조회",
          "변경 버튼 선택 → 신규/변경 요청과 동일한 화면에서 정보 수정 후 저장",
          "변경 정보 저장 시 결재 창이 다시 연동되어 재상신 가능"
        ]
      }
    ],

    scmTip:"SCM팀(MM담당) 관점: 사용자가 \"결재는 났는데 BP 코드가 안 나옵니다\"라고 문의하면 — 1) Status 확인 (Approved(1st)에서 멈춰있는지, Completed인지), 2) 결재 승인 후 5분 미만이면 대기 안내, 3) 5분 이상 경과했는데 Completed로 안 바뀌면 [ZMMR066]에서 해당 Request No의 처리 로그를 확인하여 오류 원인을 파악·재처리합니다."
  }
};

/* ====================================================================
 *  DETAIL — 상세 콘텐츠 정의
 *  현재는 2.3 BP (벤더마스터 요청관리) 만 채워져 있고,
 *  나머지 항목은 향후 추가 예정 (placeholder 표시)
 * ==================================================================== */
const DETAIL={
  /* ============================================================
   * 01 Overview
   * ============================================================ */
  "전체 시스템 구성도":{
    badge:"Overview",title:"전체 시스템 구성도",
    subtitle:"동화기업 SCM의 MM 업무를 지원하는 핵심 시스템과 그 역할",
    definition:"동화기업 SCM의 MM(Materials Management) 업무에서 사용하는 핵심 시스템과 그 역할을 한눈에 살펴봅니다. SAP ERP를 중심으로 업무서비스 BP / MRO / 그린넷 결재 / WMS·바코드가 어떻게 연결되어 MM 업무를 지원하는지 이해합니다.",
    sections:[{
      title:"핵심 시스템",
      customHtml:`
        <div class="sys-overview">
          <div class="sys-card">
            <div class="sys-card-head"><span class="sys-card-dot"></span><span class="sys-card-name">SAP ERP</span><span class="sys-card-tag">Source of Truth</span></div>
            <div class="sys-card-desc">자재마스터, 구매요청(PR), 발주(PO), 입고(GR), 송장(IV), 재고가 모두 기록되는 회계·물류의 기준 시스템.</div>
          </div>
          <div class="sys-card bp">
            <div class="sys-card-head"><span class="sys-card-dot"></span><span class="sys-card-name">업무서비스 BP</span><span class="sys-card-tag">거래처 관리</span></div>
            <div class="sys-card-desc">벤더(공급업체)의 신규 등록·정보 변경 요청을 결재 흐름과 함께 처리하는 거래처 관리 시스템. 승인 후 ERP BP에 자동 반영(ZMMR065).</div>
          </div>
          <div class="sys-card mro">
            <div class="sys-card-head"><span class="sys-card-dot"></span><span class="sys-card-name">MRO 시스템</span><span class="sys-card-tag">자재마스터 요청</span></div>
            <div class="sys-card-desc">일반자재(MRO·소모품·간접재) 마스터 신규/변경 요청을 처리. 요청자가 ZMMR060N으로 신청하면 전략구매가 ZMMR062에서 검토·승인 후 ERP 자재마스터로 등록.</div>
          </div>
          <div class="sys-card greennet">
            <div class="sys-card-head"><span class="sys-card-dot"></span><span class="sys-card-name">그린넷 결재</span><span class="sys-card-tag">전자결재</span></div>
            <div class="sys-card-desc">원부재료 자재마스터 요청, 비품 요청·불출·반납 등 사내 결재가 필요한 모든 요청의 전자결재 플랫폼. 결재 완료된 문서가 ERP/비품시스템으로 흘러갑니다.</div>
          </div>
          <div class="sys-card mes">
            <div class="sys-card-head"><span class="sys-card-dot"></span><span class="sys-card-name">WMS · 바코드</span><span class="sys-card-tag">현장 시스템</span></div>
            <div class="sys-card-desc">창고/생산 현장에서 자재 입출고를 바코드/PDA로 처리. 스캔된 데이터는 인터페이스를 통해 ERP 재고로 실시간 반영.</div>
          </div>
        </div>

        <div class="tip-box" style="margin-top:18px">
          <span class="label">핵심 포인트</span>
          ERP는 모든 MM 트랜잭션의 최종 기록 시스템입니다. BP·그린넷·MES는 각자의 입력 채널이고, 결국 데이터는 모두 ERP의 자재마스터·구매오더·재고문서로 모입니다.
        </div>

        <h2>시스템별 사용자와 역할</h2>
        <table class="info-table">
          <thead><tr><th>시스템</th><th>주 사용자</th><th>주요 업무</th></tr></thead>
          <tbody>
            <tr><td><span class="sys-badge sys-erp">ERP</span></td><td>구매팀, 외주관리팀, 자재 담당, 재무</td><td>마스터 조회, PR/PO 생성, GR/IV 처리, 재고 조회</td></tr>
            <tr><td><span class="sys-badge sys-bp">업무서비스 BP</span></td><td>구매팀, 거래처 등록 담당</td><td>벤더 신규/변경 요청 및 결재 (→ {ZMMR065} 반영)</td></tr>
            <tr><td><span class="sys-badge sys-mro">MRO</span></td><td>현업 요청자, 전략구매</td><td>일반자재 마스터 신규/변경 요청·승인 (ZMMR060N · ZMMR062)</td></tr>
            <tr><td><span class="sys-badge sys-greennet">그린넷</span></td><td>현업 요청자, 결재선 임직원</td><td>원부재료 자재마스터 결재, 비품 요청 결재</td></tr>
            <tr><td><span class="sys-badge sys-wms">WMS</span></td><td>창고 담당, 생산 현장</td><td>입고/출고 바코드 스캔, 실물 처리</td></tr>
          </tbody>
        </table>
      `
    }]
  },

  "조직구조":{
    badge:"Overview",title:"조직구조",
    subtitle:"Company Code · Plant · Storage Location · Purchasing Org/Group",
    definition:"SAP MM 조직 구조의 핵심 개념인 Company Code(법인), Plant(사업장), Storage Location(저장위치), Purchasing Organization/Group(구매조직)을 이해합니다. 모든 MM 트랜잭션은 이 조직 단위들 위에서 발생합니다.",
    sections:[
      {
        title:"Company Code · Plant",
        customHtml:`
          <div class="info-box">
            <span class="label">왜 중요한가</span>
            Company Code는 <strong>"누가 회계 책임을 지는가"</strong>이고, Plant는 <strong>"어디서 물류가 일어나는가"</strong>입니다. PR/PO/GR/IV 모든 트랜잭션은 두 코드 위에서 발생합니다.
          </div>

          <h2>두 개념의 관계</h2>
          <div class="org-tree">
            <div class="org-level">
              <div class="org-node root"><span class="org-label">Client</span>SAP 시스템 전체</div>
            </div>
            <div class="org-arrow-down">↓</div>
            <div class="org-level">
              <div class="org-node"><span class="org-label">Company Code</span>법인 (회계 단위)</div>
            </div>
            <div class="org-arrow-down">↓ 1:N</div>
            <div class="org-level">
              <div class="org-node"><span class="org-label">Plant</span>사업장 1</div>
              <div class="org-node"><span class="org-label">Plant</span>사업장 2</div>
              <div class="org-node"><span class="org-label">Plant</span>사업장 N</div>
            </div>
          </div>

          <h2>핵심 차이</h2>
          <table class="info-table">
            <thead><tr><th style="width:140px">구분</th><th>Company Code</th><th>Plant</th></tr></thead>
            <tbody>
              <tr><td><strong>본질</strong></td><td>법적 회계 단위</td><td>물리적 사업장 단위</td></tr>
              <tr><td><strong>예시</strong></td><td>동화기업㈜, DWVN 등</td><td>가좌동, 북성동, 호치민, 하노이 등</td></tr>
              <tr><td><strong>관계</strong></td><td>1개 Company Code에 여러 Plant 소속</td><td>반드시 1개 Company Code에 귀속</td></tr>
              <tr><td><strong>주요 용도</strong></td><td>재무제표·세무 기준</td><td>구매·재고·생산 처리 기준</td></tr>
            </tbody>
          </table>

          <div class="tip-box">
            <span class="label">파워유저 팁</span>
            대부분의 MM T-Code는 <strong>Plant 입력이 필수</strong>입니다(MB52, ME51N, MIGO 등). 자재가 같아도 Plant가 다르면 별개의 재고로 관리됩니다.
          </div>
        `
      },
      {
        title:"Storage Location (저장위치)",
        customHtml:`
          <div class="info-box">
            <span class="label">한 줄 정의</span>
            Storage Location은 <strong>한 Plant 안에서 자재를 어디에 보관하는지</strong>를 구분하는 단위입니다. 같은 Plant·같은 자재라도 Storage Location이 다르면 별개의 재고로 표시됩니다.
          </div>

          <h2>위치 관계</h2>
          <div class="org-tree">
            <div class="org-level">
              <div class="org-node root"><span class="org-label">Plant</span>사업장 (예: 가좌동)</div>
            </div>
            <div class="org-arrow-down">↓ 1:N</div>
            <div class="org-level">
              <div class="org-node"><span class="org-label">Stor. Loc.</span>원자재 창고</div>
              <div class="org-node"><span class="org-label">Stor. Loc.</span>부자재 창고</div>
              <div class="org-node"><span class="org-label">Stor. Loc.</span>완제품 창고</div>
              <div class="org-node"><span class="org-label">Stor. Loc.</span>품질 보류</div>
            </div>
          </div>

          <h2>실무에서 중요한 점</h2>
          <table class="info-table">
            <thead><tr><th style="width:170px">상황</th><th>Storage Location의 역할</th></tr></thead>
            <tbody>
              <tr><td>재고 조회 (MB52)</td><td>같은 자재라도 Storage Location별로 수량이 분리되어 표시</td></tr>
              <tr><td>출고 처리 (MB21·MIGO)</td><td>출고할 자재가 어느 Storage Location에 있는지 지정 필수</td></tr>
              <tr><td>재고 이동</td><td>같은 Plant 내에서 Storage Location 간 자재 이동도 별도 트랜잭션</td></tr>
              <tr><td>재고 실사</td><td>실사 단위가 Storage Location 단위로 잡힘</td></tr>
            </tbody>
          </table>

          <div class="warn-box">
            <span class="label">자주 발생하는 실수</span>
            Plant만 맞고 Storage Location을 잘못 입력하면 <strong>"재고가 없습니다"</strong> 오류가 발생합니다. MB52에서 자재가 어느 Storage Location에 있는지 먼저 확인하는 습관을 들이세요.
          </div>
        `
      },
      {
        title:"Purchasing Organization · Purchasing Group",
        customHtml:`
          <div class="info-box">
            <span class="label">두 개념을 한 줄로</span>
            <strong>Purchasing Organization</strong>은 "구매 권한을 가진 조직 단위", <strong>Purchasing Group</strong>은 "실제 구매 업무를 수행하는 담당자 그룹"입니다.
          </div>

          <h2>관계 구조</h2>
          <div class="org-tree">
            <div class="org-level">
              <div class="org-node root"><span class="org-label">Company Code</span>법인</div>
            </div>
            <div class="org-arrow-down">↓</div>
            <div class="org-level">
              <div class="org-node"><span class="org-label">Purch. Org</span>구매조직<br>(법적 권한)</div>
            </div>
            <div class="org-arrow-down">↓ N:N</div>
            <div class="org-level">
              <div class="org-node"><span class="org-label">Purch. Group</span>전략구매팀</div>
              <div class="org-node"><span class="org-label">Purch. Group</span>외주관리팀</div>
              <div class="org-node"><span class="org-label">Purch. Group</span>총무 (비품)</div>
            </div>
          </div>

          <h2>주요 차이</h2>
          <table class="info-table">
            <thead><tr><th style="width:130px">구분</th><th>Purchasing Organization</th><th>Purchasing Group</th></tr></thead>
            <tbody>
              <tr><td><strong>의미</strong></td><td>구매 계약·발주의 법적 주체</td><td>실무 담당자/팀 단위</td></tr>
              <tr><td><strong>용도</strong></td><td>벤더와의 계약, 단가 협상</td><td>발주서 처리, 입고 follow-up</td></tr>
              <tr><td><strong>입력 시점</strong></td><td>PO 생성 시 (ME21N)</td><td>PR/PO 생성 시</td></tr>
              <tr><td><strong>변경 빈도</strong></td><td>드물다 (회사 조직 단위)</td><td>상대적으로 자주 변경</td></tr>
            </tbody>
          </table>

          <div class="tip-box">
            <span class="label">파워유저 팁</span>
            PR을 생성할 때 Purchasing Group을 정확히 지정하면, 해당 그룹 담당자에게 자동으로 작업 큐가 떨어집니다(ME57). Purchasing Group이 잘못되면 PR이 엉뚱한 담당자에게 가서 처리가 늦어질 수 있습니다.
          </div>
        `
      }
    ]
  },

  "구매 프로세스 흐름":{
    badge:"Overview",title:"구매 프로세스 흐름",
    subtitle:"자재마스터 등록부터 PR → PO → GR → IV까지",
    definition:"자재마스터에서 시작해 PR(구매요청) → PO(구매발주) → GR(입고) → IV(송장)로 이어지는 표준 구매 프로세스 전체 흐름과, 각 단계에서 어떤 시스템이 어떻게 개입하는지 이해합니다.",
    sections:[
      {
        title:"전체 프로세스 흐름",
        customHtml:`
          <div class="process-flow">
            <div class="flow-step mro"><span class="step-sys">MRO/그린넷</span>마스터 결재</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>자재마스터<br>등록</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>구매요청<br>(PR)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>구매발주<br>(PO)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step mes"><span class="step-sys">WMS</span>실물 입고<br>스캔</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>입고전기<br>(GR)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>송장확인<br>(IV)</div>
          </div>

          <h2>단계별 상세</h2>
          <table class="info-table">
            <thead>
              <tr><th style="width:40px">#</th><th>업무</th><th>시스템</th><th>담당</th><th>핵심 T-Code · 메뉴</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>자재마스터 신규/변경 요청·결재</td>
                <td><span class="sys-badge sys-mro">MRO</span><span class="sys-badge sys-greennet">그린넷</span></td>
                <td>요청자 / 전략구매 / 결재선</td>
                <td>ZMMR060N · ZMMR062</td>
              </tr>
              <tr class="auto-row">
                <td>2</td>
                <td>자재마스터 등록</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td><span class="auto-tag">결재 승인 후 자동/수동</span></td>
                <td>ZSTB002 · MM03</td>
              </tr>
              <tr>
                <td>3</td>
                <td>구매요청 (PR) 생성</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td>현업 요청자</td>
                <td>{ME51N}</td>
              </tr>
              <tr>
                <td>4</td>
                <td>구매발주 (PO) 생성</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td>구매팀</td>
                <td>ME57 → {ME21N}</td>
              </tr>
              <tr>
                <td>5</td>
                <td>실물 입고 / 바코드 스캔</td>
                <td><span class="sys-badge sys-wms">WMS</span></td>
                <td>창고 담당</td>
                <td>PDA · 입고</td>
              </tr>
              <tr class="auto-row">
                <td>6</td>
                <td>입고전기 (GR)</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td><span class="auto-tag">I/F 자동 또는 수동</span></td>
                <td>{MIGO} · ZIMGAI</td>
              </tr>
              <tr>
                <td>7</td>
                <td>송장확인 (IV)</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td>구매팀 · 재무</td>
                <td>{MIRO}</td>
              </tr>
              <tr>
                <td>8</td>
                <td>재고 조회 / 출고 / 이동</td>
                <td><span class="sys-badge sys-erp">ERP</span></td>
                <td>자재 담당 · 현업</td>
                <td>{MB52} · MB21 · {MIGO}</td>
              </tr>
            </tbody>
          </table>

          <div class="flow-legend">
            <div class="flow-legend-item"><span class="flow-legend-dot manual"></span><span>사용자 작업 단계</span></div>
            <div class="flow-legend-item"><span class="flow-legend-dot auto"></span><span>인터페이스 자동 처리 (시스템 간 연계)</span></div>
          </div>

          <div class="warn-box">
            <span class="label">신규자가 가장 많이 헷갈리는 점</span>
            <strong>PR과 PO는 다릅니다.</strong> PR은 현업이 "이 자재가 필요해요"라고 요청하는 문서이고, PO는 구매팀이 벤더에게 "이 자재를 보내주세요"라고 발주하는 공식 문서입니다. PR 1건이 PO 여러 건으로 분리되거나, 여러 PR이 1건의 PO로 합쳐질 수도 있습니다.
          </div>

          <div class="tip-box">
            <span class="label">3-Way Match</span>
            SAP MM의 핵심 통제 원리입니다. <strong>PO(주문) ↔ GR(받은 것) ↔ IV(청구된 것)</strong> 3가지가 일치해야 송장이 정상 처리됩니다. 수량·금액에 차이가 있으면 IV가 보류되며, 차이를 해소해야 회계전표가 발생합니다.
          </div>
        `
      },
      {
        title:"PR → PO → GR → IV 표준 흐름과 T-Code",
        customHtml:`
          <div class="process-flow">
            <div class="flow-step erp"><span class="step-sys">ERP</span>PR 생성<br>(ME51N)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>PR 결재<br>(ZMMR010)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>PO 생성<br>(ME21N)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>PO 결재<br>(ZMMR011)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step mes"><span class="step-sys">WMS</span>입고 스캔</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>GR<br>(MIGO)</div>
            <span class="flow-arrow">→</span>
            <div class="flow-step erp"><span class="step-sys">ERP</span>IV<br>(MIRO)</div>
          </div>

          <h2>단계별 핵심</h2>
          <table class="info-table">
            <thead><tr><th style="width:50px">#</th><th>단계</th><th>핵심 T-Code</th><th>주 담당</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>구매요청 (PR)</td><td>{ME51N}</td><td>현업 / 생산 (구매담당자)</td></tr>
              <tr><td>2</td><td>PR 결재 상신</td><td>ZMMR010</td><td>현업 / 승인담당자</td></tr>
              <tr><td>3</td><td>PR 진행상태</td><td>ZMMR020</td><td>구매</td></tr>
              <tr><td>4</td><td>구매발주 (PO)</td><td>ME57 → {ME21N}</td><td>구매</td></tr>
              <tr><td>5</td><td>PO 결재 상신</td><td>ZMMR011</td><td>구매</td></tr>
              <tr><td>6</td><td>발주서 출력 / WMS 전송</td><td>ZMMR016 / ZMMR001</td><td>구매</td></tr>
              <tr><td>7</td><td>입고 (GR)</td><td>{MIGO}</td><td>창고 / WMS</td></tr>
              <tr><td>8</td><td>송장 (IV)</td><td>{MIRO}</td><td>구매</td></tr>
              <tr><td>9</td><td>PO 진행상태</td><td>ZMMR007</td><td>구매</td></tr>
            </tbody>
          </table>
        `
      }
    ]
  },

  "재고 프로세스 흐름":{
    badge:"Overview",title:"재고 프로세스 흐름",
    subtitle:"입고 · 출고 · 이동 · 조회를 한눈에",
    definition:"입고된 자재가 ERP 안에서 어떻게 보관·이동·출고되는지, 그리고 각 단계에서 어떤 T-Code가 사용되는지 정리합니다. 재고관리는 MM의 일상 업무 중 가장 자주 다루는 영역입니다.",
    sections:[{
      title:"전체 흐름과 핵심 T-Code",
      customHtml:`
        <div class="process-flow">
          <div class="flow-step erp"><span class="step-sys">입고</span>GR<br>(MIGO)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step erp"><span class="step-sys">조회</span>재고 확인<br>(MB52)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step erp"><span class="step-sys">이동</span>이전전기<br>(MIGO)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step erp"><span class="step-sys">출고</span>예약오더 / 기타출고<br>(MB21 · MIGO)</div>
          <span class="flow-arrow">→</span>
          <div class="flow-step erp"><span class="step-sys">이력</span>자재 이력<br>(MB51)</div>
        </div>

        <h2>핵심 T-Code</h2>
        <table class="info-table">
          <thead><tr><th style="width:140px">T-Code</th><th>용도</th></tr></thead>
          <tbody>
            <tr><td>{MB52}</td><td>현재 재고 조회 (자재별 · Plant별 · Storage Location별)</td></tr>
            <tr><td>{MB51}</td><td>자재 이력 조회 (입고·출고·이동 모든 트랜잭션)</td></tr>
            <tr><td><strong>MB21</strong></td><td>예약오더 생성</td></tr>
            <tr><td>{MIGO}</td><td>입고·출고·이전전기 등 거의 모든 자재문서 처리</td></tr>
            <tr><td>{MM03}</td><td>자재마스터 조회 (재고관리 단위 확인)</td></tr>
          </tbody>
        </table>

        <div class="tip-box">
          <span class="label">파워유저 팁</span>
          재고 차이가 발생하면 무조건 MIGO로 조정하지 마세요. 먼저 <strong>MB51로 자재 이력을 시간순으로 추적</strong>하여 어느 트랜잭션에서 차이가 시작됐는지 원인을 파악하는 것이 우선입니다. 원인을 모른 채 조정하면 같은 문제가 반복됩니다.
        </div>

        <div class="warn-box">
          <span class="label">자주 헷갈리는 점</span>
          MIGO는 <strong>이동유형(Movement Type)</strong>에 따라 입고도 되고 출고도 되고 이전전기도 됩니다. 같은 화면이지만 이동유형 선택이 회계처리에 직결되므로, 화면이 익숙하다고 이동유형을 대충 선택하지 마세요.
        </div>
      `
    }]
  },

  /* ============================================================
   * 02 마스터 데이터
   * ============================================================ */
  "BP":{
    badge:"마스터 데이터",title:"벤더마스터 요청관리",subtitle:"신규 생성 · 확장 · 변경 — 업무서비스 BP + 그린넷 결재",
    definition:"신규 벤더 생성 / 기존 벤더 확장·수정으로 구분됩니다. 벤더 등록 시 먼저 SAP 시스템에 동일 벤더가 이미 등록되어 있는지 확인합니다. 일치하는 정보가 없으면 신규 벤더 코드를 생성 요청하고, 기존 벤더를 확장하는 경우 용도에 따라 구매처(일반비용) 또는 구매처(구매오더)로 확장합니다. 결재 승인 이후 최대 5분 뒤에 자동으로 생성됩니다. 다이어그램의 시스템 박스(1·2·7번)나 본문의 칩을 클릭하면 단계별 사용 매뉴얼이 열립니다.",
    sections:[{
      title:"전체 프로세스 흐름",
      svgDiagram:true,
      summary:"요청부서가 [업무서비스 BP — 조회]에서 벤더 등록 여부를 먼저 확인하고, [업무서비스 BP — 요청문서 작성]에서 신규 또는 변경 요청문서를 작성합니다. 그린넷에서 결재가 승인되면 {ZMMR065}를 통해 SAP에 자동 반영되며, 진행 상태는 [업무서비스 BP — 상태 조회]에서 확인합니다. 오류가 있을 경우에만 SCM팀이 {ZMMR066}에서 수정합니다.",
      steps:[
        {num:1,text:"벤더 등록 여부 조회 — [업무서비스 BP — 조회]에서 사업자등록번호·업체명으로 기존 벤더 검색하여 중복 확인",teams:["sales"]},
        {num:2,text:"신규/변경 요청문서 작성 — [업무서비스 BP — 요청문서 작성]에서 사업자 벤더는 세금번호·대표자명·업태·업종 필수 입력, 사업자등록증 사본 등 첨부",teams:["sales"]},
        {num:3,text:"요청문서 결재 상신 — 입력한 문서를 저장하고 그린넷 기안문으로 상신",teams:["sales"]},
        {num:4,text:"요청문서 결재 승인 — 그린넷 결재선의 최종 승인 처리. 승인 완료 시 자동으로 다음 단계 진행",teams:["sales"]},
        {num:5,text:"벤더 자동 생성·변경 — 결재 승인 후 최대 5분 이내 {ZMMR065}로 SAP 벤더마스터 자동 반영",teams:["erp"]},
        {num:6,text:"오류 발생 시 수정 — 자동 처리 실패 건만 SCM팀이 {ZMMR066}으로 확인·수정·재처리",teams:["erp"]},
        {num:7,text:"요청문서 상태 조회 — [업무서비스 BP — 상태 조회]의 BP Request Status에서 진행 상태 확인 (Requested / Approved(1st) / Completed / Rejected)",teams:["sales"]}
      ],
      teamTable:[
        {team:"요청부서",key:"sales",tasks:"벤더 등록 여부 조회, 신규/변경 요청문서 작성, 결재 상신·승인, 상태 조회 (업무서비스 BP + 그린넷)"},
        {team:"SCM팀",key:"erp",tasks:"벤더 자동 생성·변경 모니터링 ({ZMMR065}), 오류 건 수정·재처리 ({ZMMR066})"}
      ]
    }]
  }
};

/* ====================================================================
 *  03. 구매 관리 — 구매요청 (PR) 상세
 * ==================================================================== */
DETAIL["구매요청"]={
  badge:"구매 관리",
  title:"구매요청 (PR) 관리",
  subtitle:"원부재료 PR / 일반자재 PR — 생성 → 릴리즈 → 결재 → 진행상태 조회",
  definition:"현업에서 자재가 필요할 때 SAP에 PR(Purchase Requisition)을 등록하여 구매팀이 PO로 전환할 수 있도록 요청하는 프로세스입니다. 동화기업은 원부재료(생산팀 요청)와 일반자재(요청부서 요청) 두 가지 흐름을 운영하며, 구매그룹에 따라 릴리즈 전략이 달라집니다.",
  sections:[
    {
      title:"1.1 원부재료 구매요청",
      svgDiagram:true,
      svgDiagramId:"rawMaterialPR",
      summary:"생산팀(구매담당자)이 원부자재 재고를 WMS에서 확인한 후 SAP에서 PR을 생성하고, 릴리즈 필요 시 그린넷 결재로 상신합니다. 승인 완료된 PR은 구매팀이 PO로 전환합니다.",
      steps:[
        {num:1,text:"구매요청 대상 확인 — 자재/수량 결정 (Manual)",teams:["prod"]},
        {num:2,text:"원부자재 재고 확인 — WMS 재고 현황 화면에서 현재고·안전재고 점검",teams:["prod"]},
        {num:3,text:"구매요청 생성 — {ME51N}로 PR 등록 (자재·수량·납기·플랜트·구매그룹)",teams:["prod"]},
        {num:4,text:"릴리즈 필요여부 확인 — 구매그룹에 따라 릴리즈 필요/불필요 결정. 불필요 시 PR 즉시 PO 전환 가능",teams:["prod"]},
        {num:5,text:"결재 상신 — {ZMMR010}로 릴리즈 상태 확인 후 그린넷 '자재구입품의' 결재 상신",teams:["prod"]},
        {num:6,text:"진행상태 조회 — {ZMMR020}로 PR/PO 통합 진행상태 모니터링",teams:["prod"]},
        {num:7,text:"결재 승인 — 위임전결 규정에 따라 승인담당자가 그린넷 결재 승인 (승인 후 SAP 릴리즈 자동 완료)",teams:["biz"]}
      ],
      teamTable:[
        {team:"생산(구매담당자)",key:"prod",tasks:"재고 확인 (WMS), PR 생성 (ME51N), 릴리즈 확인·결재 상신 (ZMMR010), 진행상태 조회 (ZMMR020)"},
        {team:"승인담당자",key:"biz",tasks:"그린넷 결재 승인 (위임전결 규정 적용)"}
      ]
    },
    {
      title:"1.2 일반자재 구매요청",
      svgDiagram:true,
      svgDiagramId:"generalMaterialPR",
      summary:"요청부서(구매담당자)가 필요 자재를 ME51N으로 PR 등록하고 결재 상신합니다. 원부재료 흐름과 거의 동일하지만 재고 확인 단계가 없고, 계정지정 K(코스트센터)로 등록되는 경우가 많습니다.",
      steps:[
        {num:1,text:"구매요청 대상 확인 — 요청부서에서 필요 자재/수량 결정 (Manual)",teams:["sales"]},
        {num:2,text:"구매요청 생성 — {ME51N}로 PR 등록 (자재·수량·납기·플랜트·계정지정 K)",teams:["sales"]},
        {num:3,text:"릴리즈 필요여부 확인 — 구매그룹에 따라 릴리즈 필요/불필요 결정",teams:["sales"]},
        {num:4,text:"결재 상신 — {ZMMR010}로 그린넷 '자재구입품의' 결재 상신",teams:["sales"]},
        {num:5,text:"결재 승인 — 위임전결 규정에 따라 요청부서 승인담당자가 결재 승인",teams:["biz"]}
      ],
      teamTable:[
        {team:"요청부서(구매담당자)",key:"sales",tasks:"PR 생성 (ME51N), 결재 상신 (ZMMR010), 진행상태 조회 (ZMMR020)"},
        {team:"승인담당자",key:"biz",tasks:"그린넷 결재 승인 (위임전결 규정 적용)"}
      ]
    }
  ]
};

/* ====================================================================
 *  구매요청 SVG 다이어그램 함수
 * ==================================================================== */

const NAV=[
  {l1:"Overview",num:"01",items:["전체 시스템 구성도","조직구조","구매 프로세스 흐름","재고 프로세스 흐름"]},
  {l1:"마스터 데이터",num:"02",items:["원부재료","일반자재","BP"]},
  {l1:"구매 관리",num:"03",items:["구매요청","구매오더","일반자재 입고","원부재료 입고","송장 관리","수입 구매"]},
  {l1:"자재/재고",num:"04",items:["기타출고","일반자재 출고","관계사 이전전기","플랜트 이전전기","저장위치 이전전기","재고 관리 (조회)","재고 실사"]},
  {l1:"반품",num:"05",items:["반품 구매오더","반품 자재출고"]},
  {l1:"마감",num:"06",items:["물류 마감","비용 마감"]}
];
