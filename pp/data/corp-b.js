// ============================================================
// 법인B PP 모듈 데이터 (샘플)
// 동화기업과 다른 프로세스만 override
// ============================================================

const CORP_META = {
  id: "corp-b",
  name: "법인B",
  plant: "B100"
};

// TCODE는 동화기업과 동일하다고 가정 (dongwha.js 로드 후 이 파일로 덮어씀)
// 법인B에서 다른 T-code가 있으면 여기서 추가/수정

// 법인B만의 DETAIL — 생산 계획 관리 프로세스가 다름
DETAIL["생산 계획 관리"] = {
  badge:"생산계획", title:"생산 계획 관리", subtitle:"수요계획 → 생산승인 → MRP 실행",
  definition:"법인B의 생산계획은 수요계획팀의 Forecast를 기반으로 생산승인위원회 검토 후 MRP를 실행하는 방식으로 운영됩니다.",
  sections:[{
    title:"전체 프로세스 흐름",
    svgDiagram:false,
    summary:"수요계획팀의 Forecast 수립 → 생산승인위원회 검토 → MRP 실행 → 생산오더 발행 순서로 진행됩니다.",
    steps:[
      {num:1, text:"Forecast 수립 — 수요계획팀에서 시스템 기반 수요 예측 수립", teams:["sales"]},
      {num:2, text:"재고 및 Capacity 검토 — {MD04}·{CM01}로 현황 확인", teams:["prod"]},
      {num:3, text:"생산승인위원회 검토 — 월 1회 위원회에서 생산계획 최종 승인", teams:["biz"]},
      {num:4, text:"MRP 실행 — {MD01}로 전체 자재 소요량 계산", teams:["prod"]},
      {num:5, text:"생산오더 발행 — {CO40}으로 계획오더 → 생산오더 전환", teams:["prod"]}
    ],
    teamTable:[
      {team:"수요계획팀", key:"sales", tasks:"Forecast 수립 및 시스템 등록"},
      {team:"생산관리팀", key:"prod", tasks:"재고/Capacity 검토 (MD04, CM01), MRP 실행 (MD01), 생산오더 발행 (CO40)"},
      {team:"생산승인위원회", key:"biz", tasks:"월간 생산계획 승인"}
    ]
  }]
};

const NAV = [
  {l1:"시작하기",   num:"01", items:["전체 시스템 구성도","생산 프로세스 흐름"]},
  {l1:"마스터데이터",num:"02", items:["자재마스터 관리_제품/반제품"]},
  {l1:"생산계획",   num:"03", items:["생산 계획 관리","MRP 실행 및 오더 전환"]},
  {l1:"생산오더",   num:"04", items:["생산오더 관리"]},
  {l1:"마감관리",   num:"05", items:["일일 생산마감"]}
];
