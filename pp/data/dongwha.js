// ============================================================
// 동화기업 PP 모듈 데이터
// 수정: 이 파일만 편집하세요
// ============================================================

const CORP_META = {
  id: "dongwha",
  name: "동화기업",
  plant: "K143"
};

const TCODE={
  MD04:{title:"재고/소요량 리스트 조회",module:"PP-MRP",category:"생산계획",desc:"자재별 재고 현황, 입출고 예정, MRP 소요량을 시계열로 조회하는 핵심 트랜잭션입니다.",params:[{field:"Material (자재번호)",desc:"조회할 자재 번호",example:"YJTEST-FG-004",required:true},{field:"Plant (플랜트)",desc:"조회 대상 플랜트",example:"K143",required:true},{field:"MRP Area",desc:"특정 MRP 영역 (선택사항)",example:"",required:false}],steps:["<code>MD04</code> 실행","자재 번호: <strong>YJTEST-FG-004</strong>, 플랜트: <strong>K143</strong> 입력 후 Enter","재고/소요량 리스트 확인: Stock(재고), IndReq(독립소요량), PrdOrd(생산오더), PldOrd(계획오더) 등","Available Qty(가용재고) 컬럼에서 시점별 재고 수준 확인","필요 시 계획오더(PldOrd) 더블클릭하여 상세 정보 확인","하단 버튼 선택: <strong>Prod.Ord.</strong>(생산오더 전환), <strong>PartConvProdOrder</strong>(부분 전환), <strong>Pur.Req.</strong>(구매요청 생성)","필요한 버튼 클릭하여 오더 전환 후 MD04에서 결과 재확인"],tip:"MRP 실행 후 가장 많이 사용되는 확인 트랜잭션입니다. 계획오더를 더블클릭하면 상세 정보 및 전환 버튼이 표시됩니다.",relatedTcodes:["MD01","MD02","MD12"]},
  CM01:{title:"Capacity 평준화",module:"PP-CRP",category:"생산계획",desc:"작업장별 생산 능력(Capacity)과 부하(Load)를 확인하고 평준화 작업을 수행합니다.",params:[{field:"Work Center (작업장)",desc:"Capacity를 확인할 작업장",example:"ASSY01",required:false},{field:"Capacity Planner Group",desc:"Capacity 계획 그룹 (선택사항)",example:"",required:false},{field:"Plant (플랜트)",desc:"대상 플랜트",example:"K143",required:true},{field:"Period",desc:"조회 기간",example:"2026-05~2026-06",required:true}],steps:["<code>CM01</code> 실행","Plant: <strong>K143</strong> 입력","Work Center 또는 Capacity Planner Group 입력 (선택사항)","조회 기간 설정","실행(F8)하여 Capacity 개요 확인","과부하 작업장 확인 및 오더 재조정"],tip:"생산 능력 초과 시 계획오더 일정을 조정하거나 외주 생산을 검토하세요.",relatedTcodes:["MD04","CM07"]},
  MD61:{title:"계획독립소요량 생성",module:"PP-SOP",category:"생산계획",desc:"완제품별 판매 계획(PIR: Planned Independent Requirements)을 SAP에 등록합니다.",params:[{field:"Material (자재번호)",desc:"계획 대상 자재",example:"YJTEST-FG-004",required:true},{field:"Plant (플랜트)",desc:"대상 플랜트",example:"K143",required:true},{field:"Version",desc:"계획 버전",example:"00",required:true},{field:"Planning Period",desc:"계획 기간 및 수량",example:"2026-05: 1000EA",required:true}],steps:["<code>MD61</code> 실행","자재 번호: <strong>YJTEST-FG-004</strong>, 플랜트: <strong>K143</strong>, 버전 입력","계획 기간 및 수량 입력","저장(Ctrl+S) 후 MD04에서 반영 여부 확인"],tip:"PIR은 MRP 실행의 기초 데이터입니다. 판매계획 변경 시 반드시 업데이트하세요.",relatedTcodes:["MD04","MD01","MD62"]},
  MD01:{title:"MRP 일괄 실행 (전체)",module:"PP-MRP",category:"생산계획",desc:"모든 자재를 대상으로 MRP(Material Requirements Planning)를 실행하여 자재소요량을 계산하고 계획오더를 생성합니다.",params:[{field:"Plant (플랜트)",desc:"MRP를 실행할 플랜트",example:"1000",required:true},{field:"Processing Key",desc:"처리 방식 선택<br>• NETCH: 순변경 계획 (변경된 것만)<br>• NEUPL: 재생 계획 (전체 재계산)",example:"NEUPL",required:true},{field:"Create Purchase Req.",desc:"구매요청 자동 생성 여부",example:"1 (생성함)",required:true},{field:"Scheduling",desc:"일정 계획 방식<br>• 1: 전진 일정<br>• 2: 역산 일정<br>• 3: 리드타임만",example:"2",required:true},{field:"Planning Mode",desc:"계획 모드<br>• 1: 당일 계획<br>• 2: 미래 계획<br>• 3: 과거 계획",example:"1",required:false},{field:"MRP Area",desc:"특정 MRP 영역만 실행 (선택사항)",example:"",required:false}],steps:["<code>MD01</code> 실행","Plant: <strong>1000</strong> 입력, Processing Key: <strong>NEUPL</strong> 선택","Create Purchase Req.: 체크, Scheduling: <strong>2</strong> (역산일정) 선택","실행 모드: Test Run / Background Job 선택","실행(F8) 후 MD04에서 결과 확인"],tip:"전사 대상이므로 Background Job으로 실행하는 것이 일반적입니다. Test Run으로 먼저 실행하여 결과를 예측할 수 있습니다.",relatedTcodes:["MD02","MD04","MD12"]},
  MD12:{title:"계획오더 변경",module:"PP-MRP",category:"생산계획",desc:"MRP 실행 후 생성된 계획오더의 수량, 일정을 수정합니다.",params:[{field:"Planned Order (계획오더)",desc:"변경할 계획오더 번호",example:"1000012345",required:true},{field:"Quantity",desc:"생산 수량",example:"100",required:false},{field:"Start Date",desc:"시작일",example:"2026-05-15",required:false},{field:"Finish Date",desc:"종료일",example:"2026-05-20",required:false}],steps:["<code>MD12</code> 실행","계획오더 번호 입력 또는 MD04에서 더블클릭으로 진입","수량, 시작일, 종료일 수정","저장(Ctrl+S)"],tip:"계획오더는 생산오더로 전환되기 전까지 자유롭게 수정 가능합니다.",relatedTcodes:["MD04","MD01","CO40"]},
  CO40:{title:"계획오더 → 생산오더 일괄 전환",module:"PP",category:"생산오더",desc:"계획오더를 생산오더로 일괄 전환합니다. 생산 실행이 가능한 확정 오더로 변경됩니다.",params:[{field:"Plant (플랜트)",desc:"전환 대상 플랜트",example:"1000",required:true},{field:"Material Range",desc:"자재 범위 (선택사항)",example:"1000001~1999999",required:false},{field:"Conversion Period",desc:"전환 대상 기간",example:"2026-05-01~2026-05-31",required:true},{field:"Order Type",desc:"생산오더 유형",example:"PP01",required:false}],steps:["<code>CO40</code> 실행","플랜트: <strong>1000</strong>, 전환 기간 설정","Selection 탭에서 대상 계획오더 필터링","실행(F8)하여 전환 대상 확인","전환(Convert) 실행 후 생성된 생산오더 번호 확인"],tip:"생산오더 생성 시 자재 예약(Reservation)이 자동 생성되므로 BOM이 정확한지 사전 확인 필수입니다.",relatedTcodes:["MD12","MD04","CO01","CO02"]},
  ME51N:{title:"구매요청 생성",module:"MM-PUR",category:"구매관리",desc:"원자재 또는 외주 가공을 위한 구매요청(Purchase Requisition)을 생성합니다.",params:[{field:"Document Type",desc:"문서 유형<br>• NB: 일반 구매<br>• ZNB: 외주 가공",example:"NB",required:true},{field:"Material (자재번호)",desc:"구매 대상 자재",example:"R1000001",required:true},{field:"Quantity",desc:"구매 수량",example:"1000",required:true},{field:"Delivery Date",desc:"납기일",example:"2026-05-31",required:true},{field:"Plant (플랜트)",desc:"입고 플랜트",example:"1000",required:true},{field:"Storage Location",desc:"저장 위치",example:"0001",required:true}],steps:["<code>ME51N</code> 실행","문서 유형: <strong>NB</strong>, 자재 번호: <strong>R1000001</strong>, 수량, 납기일 입력","플랜트: <strong>1000</strong>, 저장 위치: <strong>0001</strong> 지정","계정 지정 카테고리 설정 (재고 / 소비)","저장(Ctrl+S) 후 구매요청 번호 확인"],tip:"구매요청은 구매팀에서 구매오더(PO)로 전환하여 실제 발주를 진행합니다.",relatedTcodes:["ME52N","ME53N","ME21N"]},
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
  }
};

const DETAIL={
  "연간자재마스터 관리_제품/반제품":{badge:"생산마스터 관리",title:"연간자재마스터 관리",subtitle:"제품 / 반제품",definition:"제품/반제품에 대한 연간 자재 마스터를 관리하는 프로세스입니다. 연간 계획 작성 후 BOM·라우팅·생산버전 데이터를 추출하여 필업시트를 생성하고, 품의 및 점검을 거쳐 데이터를 업로드한 뒤 표준원가를 생성합니다.",sections:[{title:"전체 프로세스 흐름",svgDiagram:true,svgDiagramId:"yearlyMaster",summary:"생산관리팀이 연간 계획을 수립하고 데이터를 추출하여 필업시트를 SCM팀에 전달합니다. SCM팀이 검증 후 업로드하면 경영관리팀이 승인 여부를 결정하고 표준원가를 생성합니다.",steps:[{num:1,text:"연간 계획 수립 — 오프라인으로 연간 계획 작성",teams:["prod"]},{num:2,text:"데이터 추출 — BOM({ZPPR002}), 라우팅({ZPPR003}), 생산버전({ZPPR004}) 추출",teams:["prod"]},{num:3,text:"필업시트 생성 — 추출 데이터 기반으로 Excel 업데이트 문서 및 필업시트 작성",teams:["prod"]},{num:4,text:"필업시트 전달 및 점검 — SCM팀으로 전달, 내용 점검",teams:["prod","erp"]},{num:5,text:"데이터 업로드 — BOM({ZPPB002}), 라우팅({ZPPB003}), 생산버전({ZPPB004}) 업로드",teams:["erp"]},{num:6,text:"품의 승인 — 승인(Y): {CK40N}·{CK24} 표준원가 생성 / 반려(N): {MM06} 삭제 플래깅",teams:["biz","erp"]},{num:7,text:"업로드 완료 조회 — {ZPPR002}·{ZPPR004}로 최종 결과 확인",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"연간 계획 수립, 데이터 추출 (ZPPR002/003/004), 필업시트 생성, 최종 조회"},{team:"SCM팀",key:"erp",tasks:"필업시트 점검, 데이터 업로드 (ZPPB002/003/004), 삭제 플래깅 (MM06)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N, CK24)"}]}]},
  "자재마스터 관리_제품/반제품":{badge:"생산마스터 관리",title:"자재마스터 관리",subtitle:"제품 / 반제품",definition:"신규 제품/반제품에 대한 자재마스터를 생성·관리하는 프로세스입니다. 일반(단건)과 대량 두 가지 방식으로 운영됩니다.",sections:[{title:"1.1 자재마스터 관리 (일반)",svgDiagram:true,svgDiagramId:"materialMasterGeneral",summary:"영업팀이 요청 자재를 확인하고 생산관리팀이 기존 자재 일치 여부를 병행 확인합니다. 승인 후 자재 등록 → 품의 → 표준원가 생성 → 인터페이스 순으로 진행됩니다.",steps:[{num:1,text:"요청 자재 확인 — 영업팀 검토 / 생산관리팀 {ZPPR001} 기존 자재 일치 여부 확인",teams:["sales","prod"]},{num:2,text:"자재 등록 처리 — {ZSTR201}·{ZSTR202} 특성값 입력 및 코드 생성, {ZSTR203} BOM·라우팅·생산버전 생성",teams:["prod"]},{num:3,text:"품의 승인 — 승인(Y): 4단계 진행 / 반려(N): {MM06} 삭제 플래깅 후 종료",teams:["biz","prod"]},{num:4,text:"표준원가 생성 — {CK40N} / {CK11N}",teams:["biz"]},{num:5,text:"연계시스템 인터페이스 — 반복제조(Y): {KKF6M} 원가 취합처 생성 → {MF30} 예비원가 추정 → {ZPPR005} 연계시스템 인터페이스",teams:["biz","prod"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"요청 자재 확인, 기안 요청"},{team:"생산관리팀",key:"prod",tasks:"기존 자재 일치 확인 (ZPPR001), 특성값 입력·코드 생성 (ZSTR201/202), BOM·라우팅·생산버전 생성 (ZSTR203), 연계시스템 인터페이스 (ZPPR005)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N/CK11N), 예비원가 추정 (KKF6M/MF30)"}]},{title:"1.2 자재마스터 관리 (대량)",svgDiagram:true,svgDiagramId:"materialMasterBulk",summary:"영업팀·생산관리팀이 공동으로 요청 자재를 검토하고, 승인 후 SCM팀이 필업시트로 대량 자재를 생성합니다. 반복제조 여부에 따라 원가 취합처 생성 후 품의를 진행합니다.",steps:[{num:1,text:"요청 자재 확인 — 영업팀·생산관리팀 공동 검토 / 생산관리팀 {ZPPR001} 기존 자재 일치 확인",teams:["sales","prod"]},{num:2,text:"대량 자재 생성 — SCM팀 {ZSTB002}·{ZSTB003}·{ZSTB004} 필업시트 업로드",teams:["erp"]},{num:3,text:"품의 진행 — 반복제조(Y): {KKF6M} 원가 취합처 생성 후 품의 / 반복제조(N): 바로 품의",teams:["erp","prod"]},{num:4,text:"품의 승인 — 승인(Y): 5단계 / 반려(N): {MM06} 삭제 플래깅 후 종료",teams:["biz","erp"]},{num:5,text:"표준원가 및 인터페이스 — {CK40N}·{CK11N} / 반복제조(Y): {MF30} → {ZPPR002}·{ZPPR004}·{C223}",teams:["biz"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"요청 자재 확인 (생산관리팀 공동)"},{team:"생산관리팀",key:"prod",tasks:"기존 자재 일치 확인 (ZPPR001), 품의 진행, 조회"},{team:"SCM팀",key:"erp",tasks:"대량 자재 생성 (ZSTB002/003/004), 원가 취합처 생성 (KKF6M), 삭제 플래깅 (MM06)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N/CK11N), 예비원가 추정 (MF30)"}]}]}
};

DETAIL["생산 계획 관리"]={badge:"생산계획",title:"생산 계획 관리",subtitle:"S&OP 회의 → MRP 실행 → 생산오더 발행",definition:"생산계획 관리는 판매계획을 기반으로 S&OP 회의를 통해 생산 가능성을 검토하고, 원자재 확보 후 SAP에서 MRP를 실행하여 생산오더를 발행하는 프로세스입니다.",sections:[{title:"전체 프로세스 흐름",svgDiagram:true,svgDiagramId:"productionPlanning",summary:"영업팀의 판매계획 수립부터 S&OP 회의, 원자재 확보, 생산관리팀의 MRP 실행 및 생산오더 발행까지 전 과정을 보여줍니다.",steps:[{num:1,text:"판매계획 수립 — 영업팀에서 Off-Line으로 판매 예측 및 계획 작성",teams:["sales"]},{num:2,text:"판매계획 재고 체크 — 생산관리팀 {MB52}로 현재 재고 확인",teams:["prod"]},{num:3,text:"판매계획 Capacity 체크 — 생산관리팀으로 생산 능력 확인",teams:["prod"]},{num:4,text:"장기 생산 계획 작성 — 구매팀에서 생산 소요량 검토",teams:["erp"]},{num:5,text:"재고이전 계획 및 원재료 소요 계획 — 구매팀에서 공장 간 재고 이동 및 원자재 수량 산정",teams:["erp"]},{num:6,text:"S&OP 회의 — S&OP팀 주관으로 판매 및 생산계획 조율",teams:["biz"]},{num:7,text:"원재료 재고 점검 — 충분(Enough) 시 생산계획 진행, 부족(Not enough) 시 원재료 구매요청",teams:["biz","erp"]},{num:8,text:"생산 계획 — 생산관리팀 {CO01}로 생산오더 발행",teams:["prod"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"판매계획 수립 (Off-Line)"},{team:"생산관리팀",key:"prod",tasks:"재고 체크 (MB52), Capacity 체크, 생산오더 발행 (CO01)"},{team:"구매팀",key:"erp",tasks:"장기 생산 계획, 재고이전 계획, 원재료 소요 계획, 원재료 구매요청 (ME51N)"},{team:"S&OP팀",key:"biz",tasks:"판매 및 생산계획 회의 주관, 원재료 재고 점검"}]}]};

DETAIL["MRP 실행 및 오더 전환"]={badge:"생산계획",title:"MRP 실행 및 오더 전환",subtitle:"MRP 실행 → 계획오더 생성 → 생산오더 전환",definition:"SAP에서 MRP를 실행하여 자재소요량을 계산하고 계획오더를 생성한 후, 검토 및 조정을 거쳐 생산오더로 전환하는 실무 프로세스입니다.",sections:[{title:"1단계: MRP 실행 및 계획오더 생성",summary:"MRP를 실행하여 자재소요량을 계산하고 계획오더를 생성합니다. 이 단계에서는 실제 재고가 변화하지 않으며, 계획오더와 구매요청만 생성됩니다.",steps:[{num:1,text:"MRP 일괄 실행 — {MD01} 전체 자재 대상 소요량 계산, 계획오더 자동 생성",teams:["prod"]},{num:2,text:"MRP 결과 확인 — {MD04} 재고/수요 현황 조회, 부족 자재 파악",teams:["prod"]},{num:3,text:"실재고 변화 없음 확인 — MRP 실행 시 실재고는 변화하지 않으며 계획오더/구매요청만 생성됨",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"MRP 일괄 실행 (MD01), MRP 결과 확인 (MD04), 부족 자재 파악"}]},{title:"2단계: 계획오더 검토 및 생산오더 전환",summary:"계획오더를 검토하고 필요시 조정한 후 생산오더로 전환합니다. 생산오더 생성 시 자재 예약(Reservation)이 자동으로 생성됩니다.",steps:[{num:1,text:"계획오더 검토 — {MD04}로 생성된 계획오더 확인",teams:["prod"]},{num:2,text:"계획오더 조정 — {MD12}로 필요시 수량/일정 수동 변경",teams:["prod"]},{num:3,text:"생산오더 전환 — {CO40} 계획오더를 생산오더로 일괄 전환",teams:["prod"]},{num:4,text:"자재 예약 확인 — 생산오더 생성 시 Reservation 자동 생성 확인",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"계획오더 검토 (MD04), 계획오더 조정 (MD12), 생산오더 전환 (CO40)"}]}]};

DETAIL["생산오더 관리"]={badge:"생산오더",title:"생산 오더 관리",subtitle:"장기계획 체크 → 단기계획 수립 → 오더 생성 → 생산 실행",definition:"장기 생산계획을 체크하고 원자재 소요량과 재고량을 파악한 후, 단기 계획을 수립하여 생산 오더를 생성하고 백플러시 및 시스템 품질관리를 고려하여 생산을 시작하는 프로세스입니다.",sections:[{title:"프로세스 개요",svgDiagram:true,svgDiagramId:"productionOrder1",summary:"장기 생산계획 체크부터 원재료 확보, 단기 계획 수립까지의 과정을 보여줍니다.",steps:[{num:1,text:"장기 생산계획 체크 — Off-Line으로 장기 생산 계획 검토",teams:["prod"]},{num:2,text:"원재료 소요량 계산 — Off-Line / {MB52} / {MB5B} / {MM8E}로 원자재 소요량 산정",teams:["prod"]},{num:3,text:"재고 확인 — Off-Line으로 재고 수량 체크",teams:["prod"]},{num:4,text:"재고량 확인 — 재고 충분(Y): 다음 단계 진행 / 부족(N): 구매 계획 점검 {ME51N}",teams:["prod","erp"]},{num:5,text:"오더 생성 및 생산 실행 결정 — 생산 실행 여부 결정",teams:["prod"]},{num:6,text:"단기계획 수립 — 단기 생산 일정 수립",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"장기 계획 체크, 원재료 소요량 계산, 재고 확인, 단기 계획 수립"},{team:"SCM팀",key:"erp",tasks:"구매 계획 점검 (ME51N)"}]},{title:"오더 생성 방식별 프로세스",svgDiagram:true,svgDiagramId:"productionOrder2",summary:"단기 계획 수립 후 반복제조, SF시스템 활용 공장, 마루공장 직접 생성, MRP 중 하나의 방식으로 생산 오더를 생성하고 생산을 진행합니다.",steps:[{num:1,text:"반복제조 — 오더 생성 없이 백플러시 프로세스 체크 후 생산 진행",teams:["prod"]},{num:2,text:"SF시스템 활용 공장 — 생산 스케줄 시스템 입력 → SF 기반 오더 생성 → 오더 인터페이스 {ZPPR006} → 다른 시스템 인터페이스 여부에 따라 WMS/Prod-IQ 전송 또는 SAP 오더 관리 → 백플러시 체크 → 생산",teams:["prod"]},{num:3,text:"마루공장 (직접 생성) — 생산오더 직접 생성 {CO01} → 오더 인터페이스 {ZPPR006} → WMS 전송 → 백플러시 체크 → 생산",teams:["prod"]},{num:4,text:"MRP — 계획오더 생성 {MD01} → 계획오더를 생산오더로 변환 {MD11} → 오더 인터페이스 {ZPPR006} → WMS/Prod-IQ 전송 또는 SAP 오더 관리 → 백플러시 체크 → 생산",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"반복제조 확인, SF 오더 생성, 생산오더 직접 생성 (CO01), MRP 실행 (MD01), 계획오더 변환 (MD11), 오더 인터페이스 (ZPPR006)"}]}]};

const NAV=[
  {l1:"시작하기",num:"01",items:["전체 시스템 구성도","생산 프로세스 흐름"]},
  {l1:"마스터데이터",num:"02",items:["자재마스터 관리_제품/반제품","연간자재마스터 관리_제품/반제품"]},
  {l1:"생산계획",num:"03",items:["생산 계획 관리"]},
  {l1:"생산오더",num:"04",items:["생산오더 관리"]},
  {l1:"생산실적",num:"05",items:["생산실적 관리","생산 후 오더 관리","결함자재 관리"]},
  {l1:"기타출고",num:"06",items:["자가소비"]},
  {l1:"마감관리",num:"07",items:["일일 생산마감","원부재료 배부"]}
];
