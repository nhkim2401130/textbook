// ============================================================
// 동화기업 (DWE) PP 모듈 데이터
// 수정: 이 파일만 편집하세요
// ============================================================

// ============================================================
// 동화기업 PP 모듈 데이터
// 수정: 이 파일만 편집하세요
// ============================================================

const CORP_META = {
  id: "dongwha",
  name: "동화기업",
  plant: "K143"
};


const DETAIL={
  "연간자재마스터 관리_제품/반제품":{badge:"생산마스터 관리",title:"연간자재마스터 관리",subtitle:"제품 / 반제품",definition:"제품/반제품에 대한 연간 자재 마스터를 관리하는 프로세스입니다. 연간 계획 작성 후 BOM·라우팅·생산버전 데이터를 추출하여 필업시트를 생성하고, 품의 및 점검을 거쳐 데이터를 업로드한 뒤 표준원가를 생성합니다.",sections:[{title:"전체 프로세스 흐름",svgDiagram:true,svgDiagramId:"yearlyMaster",summary:"생산관리팀이 연간 계획을 수립하고 데이터를 추출하여 필업시트를 SCM팀에 전달합니다. SCM팀이 검증 후 업로드하면 경영관리팀이 승인 여부를 결정하고 표준원가를 생성합니다.",steps:[{num:1,text:"연간 계획 수립 — 오프라인으로 연간 계획 작성",teams:["prod"]},{num:2,text:"데이터 추출 — BOM({ZPPR002}), 라우팅({ZPPR003}), 생산버전({ZPPR004}) 추출",teams:["prod"]},{num:3,text:"필업시트 생성 — 추출 데이터 기반으로 Excel 업데이트 문서 및 필업시트 작성",teams:["prod"]},{num:4,text:"필업시트 전달 및 점검 — SCM팀으로 전달, 내용 점검",teams:["prod","erp"]},{num:5,text:"데이터 업로드 — BOM({ZPPB002}), 라우팅({ZPPB003}), 생산버전({ZPPB004}) 업로드",teams:["erp"]},{num:6,text:"품의 승인 — 승인(Y): {CK40N}·{CK24} 표준원가 생성 / 반려(N): {MM06} 삭제 플래깅",teams:["biz","erp"]},{num:7,text:"업로드 완료 조회 — {ZPPR002}·{ZPPR004}로 최종 결과 확인",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"연간 계획 수립, 데이터 추출 (ZPPR002/003/004), 필업시트 생성, 최종 조회"},{team:"SCM팀",key:"erp",tasks:"필업시트 점검, 데이터 업로드 (ZPPB002/003/004), 삭제 플래깅 (MM06)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N, CK24)"}]}]},
  "자재마스터 관리_제품/반제품":{badge:"생산마스터 관리",title:"자재마스터 관리",subtitle:"제품 / 반제품",definition:"신규 제품/반제품에 대한 자재마스터를 생성·관리하는 프로세스입니다. 일반(단건)과 대량 두 가지 방식으로 운영됩니다.",sections:[{title:"1.1 자재마스터 관리 (일반)",svgDiagram:true,svgDiagramId:"materialMasterGeneral",summary:"영업팀이 요청 자재를 확인하고 생산관리팀이 기존 자재 일치 여부를 병행 확인합니다. 승인 후 자재 등록 → 품의 → 표준원가 생성 → 인터페이스 순으로 진행됩니다.",steps:[{num:1,text:"요청 자재 확인 — 영업팀 검토 / 생산관리팀 {ZPPR001} 기존 자재 일치 여부 확인",teams:["sales","prod"]},{num:2,text:"자재 등록 처리 — {ZSTR201}·{ZSTR202} 특성값 입력 및 코드 생성, {ZSTR203} BOM·라우팅·생산버전 생성",teams:["prod"]},{num:3,text:"품의 승인 — 승인(Y): 4단계 진행 / 반려(N): {MM06} 삭제 플래깅 후 종료",teams:["biz","prod"]},{num:4,text:"표준원가 생성 — {CK40N} / {CK11N}",teams:["biz"]},{num:5,text:"연계시스템 인터페이스 — 반복제조(Y): {KKF6M} 원가 취합처 생성 → {MF30} 예비원가 추정 → {ZPPR005} 연계시스템 인터페이스",teams:["biz","prod"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"요청 자재 확인, 기안 요청"},{team:"생산관리팀",key:"prod",tasks:"기존 자재 일치 확인 (ZPPR001), 특성값 입력·코드 생성 (ZSTR201/202), BOM·라우팅·생산버전 생성 (ZSTR203), 연계시스템 인터페이스 (ZPPR005)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N/CK11N), 예비원가 추정 (KKF6M/MF30)"}]},{title:"1.2 자재마스터 관리 (대량)",svgDiagram:true,svgDiagramId:"materialMasterBulk",summary:"영업팀·생산관리팀이 공동으로 요청 자재를 검토하고, 승인 후 SCM팀이 필업시트로 대량 자재를 생성합니다. 반복제조 여부에 따라 원가 취합처 생성 후 품의를 진행합니다.",steps:[{num:1,text:"요청 자재 확인 — 영업팀·생산관리팀 공동 검토 / 생산관리팀 {ZPPR001} 기존 자재 일치 확인",teams:["sales","prod"]},{num:2,text:"대량 자재 생성 — SCM팀 {ZSTB002}·{ZSTB003}·{ZSTB004} 필업시트 업로드",teams:["erp"]},{num:3,text:"품의 진행 — 반복제조(Y): {KKF6M} 원가 취합처 생성 후 품의 / 반복제조(N): 바로 품의",teams:["erp","prod"]},{num:4,text:"품의 승인 — 승인(Y): 5단계 / 반려(N): {MM06} 삭제 플래깅 후 종료",teams:["biz","erp"]},{num:5,text:"표준원가 및 인터페이스 — {CK40N}·{CK11N} / 반복제조(Y): {MF30} → {ZPPR002}·{ZPPR004}·{C223}",teams:["biz"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"요청 자재 확인 (생산관리팀 공동)"},{team:"생산관리팀",key:"prod",tasks:"기존 자재 일치 확인 (ZPPR001), 품의 진행, 조회"},{team:"SCM팀",key:"erp",tasks:"대량 자재 생성 (ZSTB002/003/004), 원가 취합처 생성 (KKF6M), 삭제 플래깅 (MM06)"},{team:"경영관리팀",key:"biz",tasks:"품의 승인, 표준원가 생성 (CK40N/CK11N), 예비원가 추정 (MF30)"}]}]}
};

DETAIL["생산 계획 관리"]={badge:"생산계획",title:"생산 계획 관리",subtitle:"S&OP 회의 → MRP 실행 → 생산오더 발행",definition:"생산계획 관리는 판매계획을 기반으로 S&OP 회의를 통해 생산 가능성을 검토하고, 원자재 확보 후 SAP에서 MRP를 실행하여 생산오더를 발행하는 프로세스입니다.",sections:[{title:"전체 프로세스 흐름",svgDiagram:true,svgDiagramId:"productionPlanning",summary:"영업팀의 판매계획 수립부터 S&OP 회의, 원자재 확보, 생산관리팀의 MRP 실행 및 생산오더 발행까지 전 과정을 보여줍니다.",steps:[{num:1,text:"판매계획 수립 — 영업팀에서 Off-Line으로 판매 예측 및 계획 작성",teams:["sales"]},{num:2,text:"판매계획 재고 체크 — 생산관리팀 {MB52}로 현재 재고 확인",teams:["prod"]},{num:3,text:"판매계획 Capacity 체크 — 생산관리팀으로 생산 능력 확인",teams:["prod"]},{num:4,text:"장기 생산 계획 작성 — 구매팀에서 생산 소요량 검토",teams:["erp"]},{num:5,text:"재고이전 계획 및 원재료 소요 계획 — 구매팀에서 공장 간 재고 이동 및 원자재 수량 산정",teams:["erp"]},{num:6,text:"S&OP 회의 — S&OP팀 주관으로 판매 및 생산계획 조율",teams:["biz"]},{num:7,text:"원재료 재고 점검 — 충분(Enough) 시 생산계획 진행, 부족(Not enough) 시 원재료 구매요청",teams:["biz","erp"]},{num:8,text:"생산 계획 — 생산관리팀 {CO01}로 생산오더 발행",teams:["prod"]}],teamTable:[{team:"영업팀",key:"sales",tasks:"판매계획 수립 (Off-Line)"},{team:"생산관리팀",key:"prod",tasks:"재고 체크 (MB52), Capacity 체크, 생산오더 발행 (CO01)"},{team:"구매팀",key:"erp",tasks:"장기 생산 계획, 재고이전 계획, 원재료 소요 계획, 원재료 구매요청 (ME51N)"},{team:"S&OP팀",key:"biz",tasks:"판매 및 생산계획 회의 주관, 원재료 재고 점검"}]}]};

DETAIL["MRP 실행 및 오더 전환"]={badge:"생산계획",title:"MRP 실행 및 오더 전환",subtitle:"MRP 실행 → 계획오더 생성 → 생산오더 전환",definition:"SAP에서 MRP를 실행하여 자재소요량을 계산하고 계획오더를 생성한 후, 검토 및 조정을 거쳐 생산오더로 전환하는 실무 프로세스입니다.",sections:[{title:"1단계: MRP 실행 및 계획오더 생성",summary:"MRP를 실행하여 자재소요량을 계산하고 계획오더를 생성합니다. 이 단계에서는 실제 재고가 변화하지 않으며, 계획오더와 구매요청만 생성됩니다.",steps:[{num:1,text:"MRP 일괄 실행 — {MD01} 전체 자재 대상 소요량 계산, 계획오더 자동 생성",teams:["prod"]},{num:2,text:"MRP 결과 확인 — {MD04} 재고/수요 현황 조회, 부족 자재 파악",teams:["prod"]},{num:3,text:"실재고 변화 없음 확인 — MRP 실행 시 실재고는 변화하지 않으며 계획오더/구매요청만 생성됨",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"MRP 일괄 실행 (MD01), MRP 결과 확인 (MD04), 부족 자재 파악"}]},{title:"2단계: 계획오더 검토 및 생산오더 전환",summary:"계획오더를 검토하고 필요시 조정한 후 생산오더로 전환합니다. 생산오더 생성 시 자재 예약(Reservation)이 자동으로 생성됩니다.",steps:[{num:1,text:"계획오더 검토 — {MD04}로 생성된 계획오더 확인",teams:["prod"]},{num:2,text:"계획오더 조정 — {MD12}로 필요시 수량/일정 수동 변경",teams:["prod"]},{num:3,text:"생산오더 전환 — {CO40} 계획오더를 생산오더로 일괄 전환",teams:["prod"]},{num:4,text:"자재 예약 확인 — 생산오더 생성 시 Reservation 자동 생성 확인",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"계획오더 검토 (MD04), 계획오더 조정 (MD12), 생산오더 전환 (CO40)"}]}]};

DETAIL["생산오더 관리"]={badge:"생산오더",title:"생산 오더 관리",subtitle:"장기계획 체크 → 단기계획 수립 → 오더 생성 → 생산 실행",definition:"장기 생산계획을 체크하고 원자재 소요량과 재고량을 파악한 후, 단기 계획을 수립하여 생산 오더를 생성하고 백플러시 및 시스템 품질관리를 고려하여 생산을 시작하는 프로세스입니다.",sections:[{title:"프로세스 개요",svgDiagram:true,svgDiagramId:"productionOrder1",summary:"장기 생산계획 체크부터 원재료 확보, 단기 계획 수립까지의 과정을 보여줍니다.",steps:[{num:1,text:"장기 생산계획 체크 — Off-Line으로 장기 생산 계획 검토",teams:["prod"]},{num:2,text:"원재료 소요량 계산 — Off-Line / {MB52} / {MB5B} / {MM8E}로 원자재 소요량 산정",teams:["prod"]},{num:3,text:"재고 확인 — Off-Line으로 재고 수량 체크",teams:["prod"]},{num:4,text:"재고량 확인 — 재고 충분(Y): 다음 단계 진행 / 부족(N): 구매 계획 점검 {ME51N}",teams:["prod","erp"]},{num:5,text:"오더 생성 및 생산 실행 결정 — 생산 실행 여부 결정",teams:["prod"]},{num:6,text:"단기계획 수립 — 단기 생산 일정 수립",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"장기 계획 체크, 원재료 소요량 계산, 재고 확인, 단기 계획 수립"},{team:"SCM팀",key:"erp",tasks:"구매 계획 점검 (ME51N)"}]},{title:"오더 생성 방식별 프로세스",svgDiagram:true,svgDiagramId:"productionOrder2",summary:"단기 계획 수립 후 반복제조, SF시스템 활용 공장, 마루공장 직접 생성, MRP 중 하나의 방식으로 생산 오더를 생성하고 생산을 진행합니다.",steps:[{num:1,text:"반복제조 — 오더 생성 없이 백플러시 프로세스 체크 후 생산 진행",teams:["prod"]},{num:2,text:"SF시스템 활용 공장 — 생산 스케줄 시스템 입력 → SF 기반 오더 생성 → 오더 인터페이스 {ZPPR006} → 다른 시스템 인터페이스 여부에 따라 WMS/Prod-IQ 전송 또는 SAP 오더 관리 → 백플러시 체크 → 생산",teams:["prod"]},{num:3,text:"마루공장 (직접 생성) — 생산오더 직접 생성 {CO01} → 오더 인터페이스 {ZPPR006} → WMS 전송 → 백플러시 체크 → 생산",teams:["prod"]},{num:4,text:"MRP — 계획오더 생성 {MD01} → 계획오더를 생산오더로 변환 {MD11} → 오더 인터페이스 {ZPPR006} → WMS/Prod-IQ 전송 또는 SAP 오더 관리 → 백플러시 체크 → 생산",teams:["prod"]}],teamTable:[{team:"생산관리팀",key:"prod",tasks:"반복제조 확인, SF 오더 생성, 생산오더 직접 생성 (CO01), MRP 실행 (MD01), 계획오더 변환 (MD11), 오더 인터페이스 (ZPPR006)"}]},
  {
    title:"생산오더 결과",
    svgDiagram:true,
    svgDiagramId:"productionOrderResult",
    summary:"생산 완료 후 시스템 품질관리 여부를 확인하고, 생산 실적 및 재고를 점검한 뒤 에러 체크를 거쳐 결과를 입력하고 생산오더 관리를 종료합니다.",
    steps:[
      {num:1,text:"생산 완료 확인",teams:["prod"]},
      {num:2,text:"시스템 품질관리 여부 확인 — Q.I Stock 대상이면 WMS에서 관리 후 다음 단계 진행",teams:["prod"]},
      {num:3,text:"생산 실적 및 재고 확인 — {MB51} / {MB52}로 실적 및 재고 수량 점검",teams:["prod"]},
      {num:4,text:"에러 체크 — 에러 발생 시 프로세스 중단 / 정상(Normal) 시 다음 단계 진행",teams:["prod"]},
      {num:5,text:"결과 점검 및 입력 — SAP {ZPPR011} 또는 Smart Factory {ZPPR018}로 결과 입력",teams:["prod"]},
      {num:6,text:"생산 가동 및 중단 실적 확인 — {ZPPR041}로 최종 실적 검증",teams:["prod"]},
      {num:7,text:"생산 오더 관리 종료",teams:["prod"]}
    ],
    teamTable:[
      {team:"생산관리팀",key:"prod",tasks:"실적·재고 확인 (MB51/MB52), 결과 점검 및 입력 (ZPPR011/ZPPR018), 가동·중단 실적 확인 (ZPPR041)"}
    ]
  }
]};

const NAV=[
  {l1:"시작하기",num:"01",items:["전체 시스템 구성도","생산 프로세스 흐름"]},
  {l1:"마스터데이터",num:"02",items:["자재마스터 관리_제품/반제품","연간자재마스터 관리_제품/반제품"]},
  {l1:"생산계획",num:"03",items:["생산 계획 관리"]},
  {l1:"생산오더",num:"04",items:["생산오더 관리"]},
  {l1:"생산실적",num:"05",items:["생산실적 관리","생산 후 오더 관리","결함자재 관리"]},
  {l1:"기타출고",num:"06",items:["자가소비"]},
  {l1:"마감관리",num:"07",items:["일일 생산마감","원부재료 배부"]}
];
