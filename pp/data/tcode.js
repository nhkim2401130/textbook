// ============================================================
// PP 모듈 T-code 정의
// ============================================================

const TCODE={
  MD04:{title:"재고/소요량 리스트 조회",module:"PP-MRP",category:"생산계획",desc:"자재별 재고 현황, 입출고 예정, MRP 소요량을 시계열로 조회하는 핵심 트랜잭션입니다.",params:[{field:"Material (자재번호)",desc:"조회할 자재 번호",example:"YJTEST-FG-004",required:true},{field:"Plant (플랜트)",desc:"조회 대상 플랜트",example:"K143",required:true},{field:"MRP Area",desc:"특정 MRP 영역 (선택사항)",example:"",required:false}],steps:["<code>MD04</code> 실행","자재 번호: <strong>YJTEST-FG-004</strong>, 플랜트: <strong>K143</strong> 입력 후 Enter","재고/소요량 리스트 확인: Stock(재고), IndReq(독립소요량), PrdOrd(생산오더), PldOrd(계획오더) 등","Available Qty(가용재고) 컬럼에서 시점별 재고 수준 확인","필요 시 계획오더(PldOrd) 더블클릭하여 상세 정보 확인","하단 버튼 선택: <strong>Prod.Ord.</strong>(생산오더 전환), <strong>PartConvProdOrder</strong>(부분 전환), <strong>Pur.Req.</strong>(구매요청 생성)","필요한 버튼 클릭하여 오더 전환 후 MD04에서 결과 재확인"],tip:"MRP 실행 후 가장 많이 사용되는 확인 트랜잭션입니다. 계획오더를 더블클릭하면 상세 정보 및 전환 버튼이 표시됩니다.",relatedTcodes:["MD01","MD02","MD12"]},
  CM01:{title:"Capacity 평준화",module:"PP-CRP",category:"생산계획",desc:"작업장별 생산 능력(Capacity)과 부하(Load)를 확인하고 평준화 작업을 수행합니다.",params:[{field:"Work Center (작업장)",desc:"Capacity를 확인할 작업장",example:"ASSY01",required:false},{field:"Capacity Planner Group",desc:"Capacity 계획 그룹 (선택사항)",example:"",required:false},{field:"Plant (플랜트)",desc:"대상 플랜트",example:"K143",required:true},{field:"Period",desc:"조회 기간",example:"2026-05~2026-06",required:true}],steps:["<code>CM01</code> 실행","Plant: <strong>K143</strong> 입력","Work Center 또는 Capacity Planner Group 입력 (선택사항)","조회 기간 설정","실행(F8)하여 Capacity 개요 확인","과부하 작업장 확인 및 오더 재조정"],tip:"생산 능력 초과 시 계획오더 일정을 조정하거나 외주 생산을 검토하세요.",relatedTcodes:["MD04","CM07"]},
  MD61:{title:"계획독립소요량 생성",module:"PP-SOP",category:"생산계획",desc:"완제품별 판매 계획(PIR: Planned Independent Requirements)을 SAP에 등록합니다.",params:[{field:"Material (자재번호)",desc:"계획 대상 자재",example:"YJTEST-FG-004",required:true},{field:"Plant (플랜트)",desc:"대상 플랜트",example:"K143",required:true},{field:"Version",desc:"계획 버전",example:"00",required:true},{field:"Planning Period",desc:"계획 기간 및 수량",example:"2026-05: 1000EA",required:true}],steps:["<code>MD61</code> 실행","자재 번호: <strong>YJTEST-FG-004</strong>, 플랜트: <strong>K143</strong>, 버전 입력","계획 기간 및 수량 입력","저장(Ctrl+S) 후 MD04에서 반영 여부 확인"],tip:"PIR은 MRP 실행의 기초 데이터입니다. 판매계획 변경 시 반드시 업데이트하세요.",relatedTcodes:["MD04","MD01","MD62"]},
  MD01:{title:"MRP 일괄 실행 (전체)",module:"PP-MRP",category:"생산계획",desc:"모든 자재를 대상으로 MRP(Material Requirements Planning)를 실행하여 자재소요량을 계산하고 계획오더를 생성합니다.",params:[{field:"Plant (플랜트)",desc:"MRP를 실행할 플랜트",example:"1000",required:true},{field:"Processing Key",desc:"처리 방식 선택<br>• NETCH: 순변경 계획 (변경된 것만)<br>• NEUPL: 재생 계획 (전체 재계산)",example:"NEUPL",required:true},{field:"Create Purchase Req.",desc:"구매요청 자동 생성 여부",example:"1 (생성함)",required:true},{field:"Scheduling",desc:"일정 계획 방식<br>• 1: 전진 일정<br>• 2: 역산 일정<br>• 3: 리드타임만",example:"2",required:true},{field:"Planning Mode",desc:"계획 모드<br>• 1: 당일 계획<br>• 2: 미래 계획<br>• 3: 과거 계획",example:"1",required:false},{field:"MRP Area",desc:"특정 MRP 영역만 실행 (선택사항)",example:"",required:false}],steps:["<code>MD01</code> 실행","Plant: <strong>1000</strong> 입력, Processing Key: <strong>NEUPL</strong> 선택","Create Purchase Req.: 체크, Scheduling: <strong>2</strong> (역산일정) 선택","실행 모드: Test Run / Background Job 선택","실행(F8) 후 MD04에서 결과 확인"],tip:"전사 대상이므로 Background Job으로 실행하는 것이 일반적입니다. Test Run으로 먼저 실행하여 결과를 예측할 수 있습니다.",relatedTcodes:["MD02","MD04","MD12"]},
  MD12:{title:"계획오더 변경",module:"PP-MRP",category:"생산계획",desc:"MRP 실행 후 생성된 계획오더의 수량, 일정을 수정합니다.",params:[{field:"Planned Order (계획오더)",desc:"변경할 계획오더 번호",example:"1000012345",required:true},{field:"Quantity",desc:"생산 수량",example:"100",required:false},{field:"Start Date",desc:"시작일",example:"2026-05-15",required:false},{field:"Finish Date",desc:"종료일",example:"2026-05-20",required:false}],steps:["<code>MD12</code> 실행","계획오더 번호 입력 또는 MD04에서 더블클릭으로 진입","수량, 시작일, 종료일 수정","저장(Ctrl+S)"],tip:"계획오더는 생산오더로 전환되기 전까지 자유롭게 수정 가능합니다.",relatedTcodes:["MD04","MD01","CO40"]},
  CO40:{title:"계획오더 → 생산오더 일괄 전환",module:"PP",category:"생산오더",desc:"계획오더를 생산오더로 일괄 전환합니다. 생산 실행이 가능한 확정 오더로 변경됩니다.",params:[{field:"Plant (플랜트)",desc:"전환 대상 플랜트",example:"1000",required:true},{field:"Material Range",desc:"자재 범위 (선택사항)",example:"1000001~1999999",required:false},{field:"Conversion Period",desc:"전환 대상 기간",example:"2026-05-01~2026-05-31",required:true},{field:"Order Type",desc:"생산오더 유형",example:"PP01",required:false}],steps:["<code>CO40</code> 실행","플랜트: <strong>1000</strong>, 전환 기간 설정","Selection 탭에서 대상 계획오더 필터링","실행(F8)하여 전환 대상 확인","전환(Convert) 실행 후 생성된 생산오더 번호 확인"],tip:"생산오더 생성 시 자재 예약(Reservation)이 자동 생성되므로 BOM이 정확한지 사전 확인 필수입니다.",relatedTcodes:["MD12","MD04","CO01","CO02"]},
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
    relatedTcodes:["ME52N","ME53N","ME21N"]
  },
  ZPPR001:{title:"자재 중복 조회",module:"PP (Custom)",category:"자재마스터",desc:"기존 등록된 자재와 신규 요청 자재의 중복 여부를 확인하는 동화 커스텀 조회 트랜잭션입니다.",steps:["<code>ZPPR001</code> 실행","조회 조건(자재 그룹, 특성값 등) 입력 후 실행(F8)","결과 목록에서 기존 자재와 비교 확인","일치 자재 없을 경우 신규 등록 진행"],tip:"자재명 일부만 입력해도 와일드카드(*)로 유사 자재 검색 가능합니다."},
  ZPPR002:{title:"BOM 데이터 추출/인터페이스",module:"PP (Custom)",category:"인터페이스",desc:"BOM 데이터를 추출하거나 외부 시스템으로 인터페이스하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPR002</code> 실행","플랜트 및 대상 기간 설정","실행 후 결과/전송 로그 확인","오류 건 수동 재처리"],tip:"인터페이스 오류 발생 시 SXI_MONITOR에서 메시지 상태를 확인하세요."},
  ZPPR003:{title:"라우팅 데이터 추출",module:"PP (Custom)",category:"기준정보",desc:"라우팅 데이터를 SAP에서 추출하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPR003</code> 실행","플랜트 및 자재 범위 입력","실행 후 라우팅 데이터 다운로드"],tip:"ZPPR002(BOM), ZPPR003(라우팅), ZPPR004(생산버전) 순서로 추출하는 것이 일반적입니다."},
  ZPPR004:{title:"생산버전 데이터 추출/인터페이스",module:"PP (Custom)",category:"인터페이스",desc:"생산버전 데이터를 추출하거나 외부 시스템으로 전송하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPR004</code> 실행","조건 입력 후 실행","결과 로그 확인"],tip:"ZPPR002와 함께 순서대로 실행하는 경우가 많습니다."},
  ZSTR201:{title:"자재 특성값 입력 (단건)",module:"PP (Custom)",category:"자재마스터",desc:"신규 자재의 특성값을 SAP에 입력하고 자재 코드를 생성하는 커스텀 트랜잭션입니다.",steps:["<code>ZSTR201</code> 실행","플랜트, 자재 유형, 산업 섹터 선택","기본 데이터 뷰에서 자재 설명, 기본 단위 입력","분류 탭에서 클래스 배정 및 특성값 입력","저장(Ctrl+S) 후 생성된 자재 번호 확인"],tip:"ZSTR201은 단건 처리용이며, 대량 생성은 ZSTB002/003/004 필업시트를 사용합니다."},
  ZSTR202:{title:"자재 특성값 수정",module:"PP (Custom)",category:"자재마스터",desc:"기존 등록된 자재의 특성값을 수정하는 커스텀 트랜잭션입니다.",steps:["<code>ZSTR202</code> 실행","수정할 자재 번호 입력","변경할 특성값 수정 후 저장"],tip:"이미 생산오더에 사용된 자재의 특성값 변경 시 담당자 확인 후 진행하세요."},
  ZSTR203:{title:"BOM·라우팅·생산버전 일괄 생성",module:"PP (Custom)",category:"자재마스터",desc:"BOM, 라우팅, 생산버전을 일괄로 생성하는 커스텀 트랜잭션입니다.",steps:["<code>ZSTR203</code> 실행","완제품 번호 및 플랜트 입력","BOM 탭: 구성 부품 및 수량 입력","라우팅 탭: 작업장, 표준 작업 시간 입력","생산버전 탭: 적용 기간 설정 후 일괄 생성"],tip:"BOM, 라우팅 중 하나만 생성도 가능합니다. 필요한 탭만 입력하고 나머지는 비워두세요."},
  ZSTB002:{title:"자재마스터 대량 생성 (기본 데이터)",module:"MM/PP (Custom)",category:"대량자재생성",desc:"엑셀 필업시트로 자재 기본 데이터를 대량 업로드하는 트랜잭션입니다.",steps:["ZSTB002 엑셀 필업시트에 자재 기본 정보 입력","<code>ZSTB002</code> 실행 후 파일 업로드","오류 로그 확인 및 수정 후 재업로드"],tip:"업로드 전 반드시 Test Run으로 오류 여부를 먼저 확인하세요."},
  ZSTB003:{title:"자재마스터 대량 생성 (구매/MRP 뷰)",module:"MM/PP (Custom)",category:"대량자재생성",desc:"자재의 구매 및 MRP 관련 뷰 데이터를 대량으로 생성하는 필업시트 트랜잭션입니다.",steps:["ZSTB002 완료 후 진행","필업시트에 MRP 유형, 조달 유형 등 입력","<code>ZSTB003</code> 실행 후 파일 업로드","오류 로그 확인"],tip:"ZSTB002 → ZSTB003 → ZSTB004 순서대로 진행해야 합니다."},
  ZSTB004:{title:"자재마스터 대량 생성 (영업/회계 뷰)",module:"MM/PP (Custom)",category:"대량자재생성",desc:"자재의 영업 및 회계 뷰 데이터를 대량으로 생성하는 필업시트 트랜잭션입니다.",steps:["ZSTB003 완료 후 진행","필업시트에 영업 조직, 계정 지정 그룹 등 입력","<code>ZSTB004</code> 실행 후 파일 업로드","최종 자재 생성 완료 확인"],tip:"영업 뷰가 필요 없는 반제품 등은 ZSTB004를 생략할 수 있습니다."},
  ZPPB002:{title:"BOM 대량 업로드",module:"PP (Custom)",category:"대량업로드",desc:"연간 자재마스터 관리 시 BOM 데이터를 대량으로 SAP에 업로드하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPB002</code> 실행","BOM 필업시트 파일 선택","업로드 실행 후 결과 로그 확인","오류 건 수정 후 재업로드"],tip:"ZPPR002로 추출한 데이터를 수정하여 ZPPB002로 업로드하는 방식으로 운영됩니다."},
  ZPPB003:{title:"라우팅 대량 업로드",module:"PP (Custom)",category:"대량업로드",desc:"연간 자재마스터 관리 시 라우팅 데이터를 대량으로 SAP에 업로드하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPB003</code> 실행","라우팅 필업시트 파일 선택","업로드 실행 후 결과 로그 확인"],tip:"ZPPB002(BOM) → ZPPB003(라우팅) → ZPPB004(생산버전) 순서로 업로드하세요."},
  ZPPB004:{title:"생산버전 대량 업로드",module:"PP (Custom)",category:"대량업로드",desc:"연간 자재마스터 관리 시 생산버전 데이터를 대량으로 SAP에 업로드하는 커스텀 트랜잭션입니다.",steps:["<code>ZPPB004</code> 실행","생산버전 필업시트 파일 선택","업로드 실행 후 결과 로그 확인","C223에서 생산버전 정상 반영 여부 확인"],tip:"생산버전 업로드 후 반드시 일관성 검사를 수행하세요."},
  KKF6M:{title:"원가 취합처 생성 (반복제조)",module:"CO-PC",category:"원가관리",desc:"반복제조 공정에서 원가를 집계하는 원가 취합처(Cost Collector)를 생성합니다.",steps:["<code>KKF6M</code> 실행","플랜트, 자재 번호 입력","생산버전 선택","원가 취합처 생성 실행","생성 결과 확인"],tip:"생산버전이 없거나 반복제조 설정이 안 된 자재는 KKF6M 실행 불가합니다."},
  MM06:{title:"자재마스터 삭제 플래그 설정",module:"MM",category:"자재마스터",desc:"사용하지 않는 자재에 삭제 플래그를 설정합니다. 실제 삭제가 아닌 삭제 예정 표시입니다.",steps:["<code>MM06</code> 실행","삭제 플래그를 설정할 자재 번호 입력","삭제 레벨 선택 (전체/플랜트/영업 조직 등)","저장(Ctrl+S)"],tip:"삭제 플래그 설정 자재는 신규 오더 발행이 불가합니다. 기존 오더 영향 여부를 먼저 확인하세요."},
  CK40N:{title:"원가 계산 실행 (표준원가 일괄)",module:"CO-PC",category:"원가관리",desc:"원가 계산 런을 생성하여 다수 자재의 표준원가를 일괄 계산·릴리즈합니다.",steps:["<code>CK40N</code> 실행","원가 계산 런 이름 및 날짜 설정 후 생성","Selection 탭: 플랜트, 자재 범위 설정","Costing 탭: 원가 계산 실행","Analysis 탭: 오류 자재 확인","Marking 탭: 표준원가 마킹","Release 탭: 표준원가 릴리즈"],tip:"릴리즈는 회계연도 기간 내 1회만 가능합니다. 반드시 원가팀 승인 후 진행하세요."},
  CK24:{
    title:"표준원가 마킹 및 릴리즈",
    module:"CO-PC",
    category:"원가관리",
    desc:"CK11N으로 계산한 원가를 실제 표준원가로 확정하는 트랜잭션입니다. 마킹(Marking)과 릴리즈(Release Standard Price) 두 단계를 같은 화면에서 순서대로 실행합니다. 마킹은 '이 원가를 다음 표준원가로 예약'하는 것이고, 릴리즈는 '해당 원가를 현재 표준원가로 확정'하는 것입니다.",
    params:[
      {field:"Posting Period (전기 기간)",desc:"원가를 적용할 회계 기간",example:"5",required:true},
      {field:"Fiscal Year (회계연도)",desc:"적용 회계연도",example:"2026",required:true},
      {field:"Plant (플랜트)",desc:"대상 플랜트",example:"K143",required:true},
      {field:"Material (자재번호)",desc:"마킹·릴리즈할 자재 코드",example:"FMD010101_T",required:true}
    ],
    steps:[
      "<code>CK24</code> 실행",
      "Posting Period <strong>5</strong>, Fiscal Year <strong>2026</strong>, Plant <strong>K143</strong>, Material <strong>FMD010101_T</strong> 입력",
      "상단 <strong>Marking</strong> 버튼 클릭 — 계산된 원가를 향후 표준원가로 예약",
      "상단 <strong>Release Standard Price</strong> 실행 — 마킹된 원가를 현재 표준원가로 확정"
    ],
    tip:"마킹과 릴리즈는 반드시 이 순서대로 진행해야 합니다. 릴리즈는 회계연도 기간 내 1회만 가능하므로 신중하게 실행하세요. 연간 자재마스터 갱신처럼 다수 자재를 한 번에 처리할 때는 CK40N을 사용합니다.",
    relatedTcodes:["CK11N","CK40N","KKF6M"]
  },
  CK11N:{
    title:"단건 원가 계산 (표준원가)",
    module:"CO-PC",
    category:"원가관리",
    desc:"단일 자재에 대한 표준원가(단위원가)를 개별적으로 계산하는 트랜잭션입니다. CK40N이 여러 자재를 일괄 처리한다면, CK11N은 특정 자재 1건의 원가를 계산·검증할 때 사용합니다. 신규 자재마스터 생성 후 표준원가 확인, BOM·라우팅 변경 후 원가 영향 사전 검토, 또는 소수 자재에 대한 원가 재계산 시 활용합니다.",
    params:[
      {field:"Material (자재번호)",desc:"원가를 계산할 자재 코드",example:"FMD010101_T",required:true},
      {field:"Plant (플랜트)",desc:"계산 대상 플랜트",example:"K143",required:true},
      {field:"Costing Variant (원가계산 변형)",desc:"원가계산 방식 설정값<br>• PPC1: 표준원가 계획<br>• GRP1: 그룹 원가계획<br>동화기업은 PPC1 → GRP1 순서로 두 번 실행",example:"PPC1",required:true},
      {field:"Costing Version (원가계산 버전)",desc:"버전 관리용. 통상 01 사용",example:"01",required:true},
      {field:"Costing Date From (시작일)",desc:"원가 유효 시작일",example:"2026-01-01",required:true},
      {field:"Costing Date To (종료일)",desc:"원가 유효 종료일",example:"2026-12-31",required:true},
      {field:"Lot Size (로트 사이즈)",desc:"원가 계산 기준 수량. 자재마스터 기본값 자동 적용",example:"1",required:false}
    ],
    steps:[
      "<code>CK11N</code> 실행",
      "자재번호 <strong>FMD010101_T</strong>, 플랜트 <strong>K143</strong>, 원가계산 변형 <strong>PPC1</strong>, 버전 <strong>01</strong>, 기간 From <strong>2026-01-01</strong> / To <strong>2026-12-31</strong> 입력 후 실행(F8)",
      "원가 구성 결과 확인 — 재료비 / 가공비 / 제조간접비 항목별 금액 검토",
      "이상 없으면 저장(Ctrl+S)",
      "<strong>GRP1</strong> 변형으로 동일하게 한 번 더 실행 — 원가계산 변형만 GRP1으로 변경 후 2~4단계 반복",
      "표준원가로 확정하려면 {CK24}로 마킹 및 릴리즈 처리"
    ],
    tip:"동화기업은 <strong>PPC1 → GRP1 순서로 두 번 실행</strong>해야 합니다. CK11N은 원가를 계산하는 단계이고, 실제 표준원가로 확정하려면 반드시 CK24(마킹 → 릴리즈)를 실행해야 합니다. 결과만 확인할 때는 저장 없이 조회만 해도 됩니다.",
    relatedTcodes:["CK40N","CK24","KKF6M","MM03"]
  },
  MF30:{title:"예비 원가 추정 (반복제조)",module:"PP-REM",category:"반복제조",desc:"반복제조 환경에서 원가 취합처 기준으로 예비 원가를 추정합니다.",steps:["<code>MF30</code> 실행","플랜트, 자재 번호(또는 원가 취합처) 입력","기간(연도/기간) 설정","실행(F8)하여 예비 원가 추정 결과 확인"],tip:"MF30은 KKF6M으로 원가 취합처가 생성된 자재에만 적용 가능합니다."},
  C223:{title:"생산버전 생성/변경",module:"PP",category:"기준정보",desc:"자재의 생산버전을 생성하거나 변경합니다. BOM과 라우팅을 연결하여 특정 생산 방식을 정의합니다.",steps:["<code>C223</code> 실행","자재 번호 및 플랜트 입력 후 Enter","신규 생산버전 추가: 버전 번호, 유효 기간, BOM 대안, 라우팅 그룹 입력","일관성 검사 실행하여 BOM·라우팅 연결 확인","저장(Ctrl+S)"],tip:"반복제조 자재는 생산버전 생성 후 반드시 KKF6M으로 원가 취합처를 생성해야 합니다."},
  CO01:{
    title:"생산오더 생성",
    module:"PP",
    category:"생산오더",
    desc:"생산오더를 직접 생성하는 트랜잭션입니다. 마루공장은 MRP를 통한 계획오더 없이 CO01로 생산오더를 직접 발행하여 생산을 시작합니다.",
    params:[
      {field:"Order Type (오더 유형)",desc:"생산오더 유형 선택",example:"PP01",required:true},
      {field:"Material (자재번호)",desc:"생산할 완제품 자재번호",example:"YJTEST-FG-004",required:true},
      {field:"Plant (플랜트)",desc:"생산 플랜트",example:"K143",required:true},
      {field:"Order Quantity (생산수량)",desc:"생산할 수량",example:"100",required:true},
      {field:"Basic Start Date (시작일)",desc:"생산 시작 예정일",example:"2026-05-12",required:true},
      {field:"Basic End Date (종료일)",desc:"생산 완료 예정일",example:"2026-05-15",required:true},
      {field:"Production Version (생산버전)",desc:"사용할 생산버전 (등록된 경우 자동 조회)",example:"0001",required:false}
    ],
    steps:[
      "<code>CO01</code> 실행",
      "Order Type: <strong>PP01</strong> 입력 후 Enter",
      "자재번호: <strong>YJTEST-FG-004</strong>, 플랜트: <strong>K143</strong> 입력",
      "생산수량, 시작일·종료일 입력",
      "상단 탭에서 BOM·라우팅 자동 연결 확인 — 자재 컴포넌트(BOM) 탭에서 원자재 구성 확인",
      "저장(Ctrl+S) 후 생성된 생산오더 번호 확인"
    ],
    tip:"마루공장은 계획오더 없이 CO01로 생산오더를 직접 발행합니다. 저장 시 BOM 기준으로 원자재 예약(Reservation)이 자동 생성되므로, 오더 생성 전 반드시 원자재 재고를 MB52로 확인하세요.",
    relatedTcodes:["CO02","CO03","CO15","MB52"]
  },

  MB51:{
    title:"자재 이력 조회",
    module:"MM-IM",
    category:"재고관리",
    desc:"기간 내 자재의 모든 입출고·이동 트랜잭션을 시간순으로 조회합니다. 생산오더 결과 확인 시 원자재 출고(GI) 및 완제품 입고(GR) 이력을 검증하는 데 사용합니다.",
    params:[
      {field:"Material (자재번호)",desc:"조회할 자재 코드",example:"YJTEST-FG-004",required:false},
      {field:"Plant (플랜트)",desc:"조회 대상 플랜트",example:"K143",required:true},
      {field:"Posting Date (전기일)",desc:"조회 기간",example:"2026-05-01 ~ 2026-05-31",required:true},
      {field:"Movement Type (이동유형)",desc:"특정 이동유형만 조회 시 입력<br>• 101: 입고<br>• 261: 생산오더 출고<br>• 531: 완제품 입고",example:"261",required:false}
    ],
    steps:[
      "<code>MB51</code> 실행",
      "Plant <strong>K143</strong>, 조회 기간 입력",
      "필요 시 이동유형 필터링",
      "실행(F8) → 트랜잭션 리스트 확인",
      "자재별 입출고 이력 및 수량 검증"
    ],
    tip:"재고 차이 발생 시 원인 추적의 핵심 도구입니다. 생산오더 결과 검증 시 이동유형 261(생산출고)·531(완제품입고)로 필터링하면 해당 오더의 자재 흐름을 빠르게 확인할 수 있습니다.",
    relatedTcodes:["MB52","CO01"]
  },
  ZPPR011:{
    title:"생산오더 결과 점검 및 입력 (SAP)",
    module:"PP (Custom)",
    category:"생산실적",
    desc:"생산 완료 후 SAP에서 생산오더 결과를 점검하고 실적을 입력하는 커스텀 트랜잭션입니다. 에러 체크 후 정상 건에 대해 생산 실적을 확정합니다.",
    steps:[
      "<code>ZPPR011</code> 실행",
      "플랜트 및 생산오더 번호 입력 후 실행(F8)",
      "결과 목록에서 오더별 실적 확인",
      "실적 입력 후 저장"
    ],
    tip:"에러 발생 건은 원인 해소 후 재처리해야 합니다. ZPPR018(Smart Factory 연계)과 함께 운영됩니다."
  },
  ZPPR018:{
    title:"생산오더 결과 점검 및 입력 (Smart Factory)",
    module:"PP (Custom)",
    category:"생산실적",
    desc:"Smart Factory 시스템과 연계하여 생산오더 결과를 점검하고 실적을 입력하는 커스텀 트랜잭션입니다. Smart Factory 적용 공장에서 ZPPR011과 함께 사용합니다.",
    steps:[
      "<code>ZPPR018</code> 실행",
      "플랜트 및 대상 오더 조회",
      "Smart Factory 연계 실적 확인",
      "결과 점검 후 저장"
    ],
    tip:"Smart Factory 미적용 공장(마루공장 등)은 ZPPR011만 사용합니다."
  },
  ZPPR041:{
    title:"생산 가동 및 중단 실적 확인",
    module:"PP (Custom)",
    category:"생산실적",
    desc:"생산오더의 가동 및 중단 실적을 조회하고 확인하는 커스텀 트랜잭션입니다. 생산오더 관리 종료 전 최종 실적을 검증하는 데 사용합니다.",
    steps:[
      "<code>ZPPR041</code> 실행",
      "플랜트 및 오더 번호 또는 기간 입력",
      "실행(F8) → 가동·중단 실적 리스트 확인",
      "이상 건 확인 후 생산오더 관리 종료"
    ],
    tip:"ZPPR011/ZPPR018 처리 완료 후 최종 검증 단계에서 사용합니다."
  }
};
