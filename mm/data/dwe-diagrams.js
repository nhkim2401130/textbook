// ============================================================
// 동화기업 (DWE) MM 모듈 다이어그램
// ============================================================

function generateRawMaterialPRDiagram(){
  return `<svg width="100%" viewBox="0 0 880 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrowPR1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrowPR1Green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#639922" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 구매요청 대상 확인 -->
  <rect x="14" y="85" width="86" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="57" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">구매요청</text>
  <text x="57" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">대상 확인</text>
  <text x="57" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">생산 / Manual</text>
  <line x1="100" y1="101" x2="120" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>

  <!-- 2. 원부자재 재고 확인 -->
  <rect x="120" y="85" width="86" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="163" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">원부자재</text>
  <text x="163" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">재고 확인</text>
  <text x="163" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">생산 / WMS</text>
  <line x1="206" y1="101" x2="226" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>

  <!-- 3. 구매요청 생성 -->
  <rect x="226" y="85" width="86" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="269" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">구매요청</text>
  <text x="269" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">생성</text>
  <text x="269" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">생산 / SAP</text>
  <text x="269" y="76" text-anchor="middle" font-size="8.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ME51N')">ME51N</text>
  <line x1="312" y1="101" x2="332" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>

  <!-- 4. 릴리즈 필요여부 (다이아몬드 분기) -->
  <polygon points="378,75 426,101 378,127 332,101" fill="#fff8e5" stroke="#b8860b" stroke-width="0.6"/>
  <text x="378" y="98" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b5310">릴리즈</text>
  <text x="378" y="109" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b5310">필요?</text>

  <!-- 4-N: 불필요 → PO 전환 (위쪽) -->
  <line x1="378" y1="75" x2="378" y2="50" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>
  <text x="395" y="62" font-size="8" fill="#6b6b66">N</text>
  <rect x="334" y="20" width="88" height="28" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6" stroke-dasharray="3,2"/>
  <text x="378" y="34" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b6b66">PR 즉시 PO 전환</text>
  <text x="378" y="44" text-anchor="middle" font-size="7.5" fill="#9b9b95">구매팀으로 이관</text>

  <!-- 4-Y: 필요 → 결재 상신 -->
  <line x1="426" y1="101" x2="446" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>
  <text x="436" y="95" text-anchor="middle" font-size="8" fill="#6b6b66">Y</text>

  <!-- 5. 결재 상신 -->
  <rect x="446" y="85" width="86" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="489" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">결재 상신</text>
  <text x="489" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">(자재구입품의)</text>
  <text x="489" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">생산 / 그린넷</text>
  <text x="489" y="76" text-anchor="middle" font-size="8.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR010')">ZMMR010</text>
  <line x1="532" y1="101" x2="552" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR1)"/>

  <!-- 6. 진행상태 조회 -->
  <rect x="552" y="85" width="86" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="595" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">진행상태</text>
  <text x="595" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">조회</text>
  <text x="595" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">생산 / SAP</text>
  <text x="595" y="76" text-anchor="middle" font-size="8.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR020')">ZMMR020</text>
  <line x1="638" y1="101" x2="658" y2="101" stroke="#639922" stroke-width="1" marker-end="url(#arrowPR1Green)"/>

  <!-- 7. 결재 승인 -->
  <rect x="658" y="85" width="86" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="701" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">결재 승인</text>
  <text x="701" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">(위임전결)</text>
  <text x="701" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">승인담당자 / 그린넷</text>
  <line x1="744" y1="101" x2="764" y2="101" stroke="#639922" stroke-width="1" marker-end="url(#arrowPR1Green)"/>

  <!-- 8. PO 전환 (다음 프로세스 - 점선) -->
  <rect x="764" y="85" width="106" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6" stroke-dasharray="3,2"/>
  <text x="817" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#6b6b66">PO 전환</text>
  <text x="817" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#6b6b66">(구매팀)</text>
  <text x="817" y="128" text-anchor="middle" font-size="7.5" fill="#9b9b95">다음 프로세스</text>

  <!-- 범례 -->
  <rect x="14" y="180" width="10" height="10" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="30" y="189" font-size="8" fill="#6b6b66">핵심 실행 단계</text>
  <rect x="120" y="180" width="10" height="10" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="136" y="189" font-size="8" fill="#6b6b66">일반 단계</text>
  <polygon points="222,180 232,185 222,190 212,185" fill="#fff8e5" stroke="#b8860b" stroke-width="0.5"/>
  <text x="240" y="189" font-size="8" fill="#6b6b66">분기점 (Y/N)</text>
  <rect x="320" y="180" width="10" height="10" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5" stroke-dasharray="2,1.5"/>
  <text x="336" y="189" font-size="8" fill="#6b6b66">다음 프로세스</text>
</svg>`;
}

function generateGeneralMaterialPRDiagram(){
  return `<svg width="100%" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrowPR2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrowPR2Green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#639922" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 구매요청 대상 확인 -->
  <rect x="14" y="85" width="90" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="59" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">구매요청</text>
  <text x="59" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#0a0a0a">대상 확인</text>
  <text x="59" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">요청부서 / Manual</text>
  <line x1="104" y1="101" x2="124" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR2)"/>

  <!-- 2. 구매요청 생성 -->
  <rect x="124" y="85" width="90" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="169" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">구매요청 생성</text>
  <text x="169" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">(계정지정 K)</text>
  <text x="169" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">요청부서 / SAP</text>
  <text x="169" y="76" text-anchor="middle" font-size="8.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ME51N')">ME51N</text>
  <line x1="214" y1="101" x2="234" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR2)"/>

  <!-- 3. 릴리즈 필요여부 (다이아몬드) -->
  <polygon points="280,75 328,101 280,127 234,101" fill="#fff8e5" stroke="#b8860b" stroke-width="0.6"/>
  <text x="280" y="98" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b5310">릴리즈</text>
  <text x="280" y="109" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b5310">필요?</text>

  <!-- 3-N -->
  <line x1="280" y1="75" x2="280" y2="50" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR2)"/>
  <text x="297" y="62" font-size="8" fill="#6b6b66">N</text>
  <rect x="236" y="20" width="88" height="28" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6" stroke-dasharray="3,2"/>
  <text x="280" y="34" text-anchor="middle" font-size="8.5" font-weight="500" fill="#6b6b66">PR 즉시 PO 전환</text>
  <text x="280" y="44" text-anchor="middle" font-size="7.5" fill="#9b9b95">구매팀으로 이관</text>

  <!-- 3-Y -->
  <line x1="328" y1="101" x2="348" y2="101" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowPR2)"/>
  <text x="338" y="95" text-anchor="middle" font-size="8" fill="#6b6b66">Y</text>

  <!-- 4. 결재 상신 -->
  <rect x="348" y="85" width="90" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="393" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">결재 상신</text>
  <text x="393" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">(자재구입품의)</text>
  <text x="393" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">요청부서 / 그린넷</text>
  <text x="393" y="76" text-anchor="middle" font-size="8.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR010')">ZMMR010</text>
  <line x1="438" y1="101" x2="458" y2="101" stroke="#639922" stroke-width="1" marker-end="url(#arrowPR2Green)"/>

  <!-- 5. 결재 승인 -->
  <rect x="458" y="85" width="90" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="503" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">결재 승인</text>
  <text x="503" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#27500A">(위임전결)</text>
  <text x="503" y="128" text-anchor="middle" font-size="7.5" fill="#6b6b66">승인담당자 / 그린넷</text>
  <line x1="548" y1="101" x2="568" y2="101" stroke="#639922" stroke-width="1" marker-end="url(#arrowPR2Green)"/>

  <!-- 6. PO 전환 (다음 프로세스) -->
  <rect x="568" y="85" width="106" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6" stroke-dasharray="3,2"/>
  <text x="621" y="100" text-anchor="middle" font-size="9" font-weight="500" fill="#6b6b66">PO 전환</text>
  <text x="621" y="111" text-anchor="middle" font-size="9" font-weight="500" fill="#6b6b66">(구매팀)</text>
  <text x="621" y="128" text-anchor="middle" font-size="7.5" fill="#9b9b95">다음 프로세스</text>

  <!-- 범례 -->
  <rect x="14" y="180" width="10" height="10" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="30" y="189" font-size="8" fill="#6b6b66">핵심 실행 단계</text>
  <rect x="120" y="180" width="10" height="10" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="136" y="189" font-size="8" fill="#6b6b66">일반 단계</text>
  <polygon points="222,180 232,185 222,190 212,185" fill="#fff8e5" stroke="#b8860b" stroke-width="0.5"/>
  <text x="240" y="189" font-size="8" fill="#6b6b66">분기점 (Y/N)</text>
  <rect x="320" y="180" width="10" height="10" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5" stroke-dasharray="2,1.5"/>
  <text x="336" y="189" font-size="8" fill="#6b6b66">다음 프로세스</text>
</svg>`;
}

function generateBPDiagram(){
  return `<svg width="100%" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#D85A30" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#639922" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 벤더 등록 여부 조회 (클릭 — 업무서비스 BP 조회 매뉴얼) -->
  <g style="cursor:pointer" onclick="openSystem('업무서비스 BP — 조회')">
    <rect x="20" y="95" width="80" height="30" rx="5" fill="#ffffff" stroke="#1d4998" stroke-width="0.8"/>
    <circle cx="28" cy="103" r="6" fill="#00582c"/>
    <text x="28" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">1</text>
    <text x="60" y="113.5" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">벤더 등록 여부 조회</text>
    <text x="60" y="138" text-anchor="middle" font-size="6" fill="#1d4998" font-weight="600">요청부서 / 업무서비스</text>
  </g>

  <line x1="100" y1="110" x2="118" y2="110" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 2. 신규/변경 요청문서 작성 (클릭 — 업무서비스 BP 요청문서 작성 매뉴얼) -->
  <g style="cursor:pointer" onclick="openSystem('업무서비스 BP — 요청문서 작성')">
    <rect x="118" y="95" width="86" height="30" rx="5" fill="#ffffff" stroke="#1d4998" stroke-width="0.8"/>
    <circle cx="126" cy="103" r="6" fill="#00582c"/>
    <text x="126" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">2</text>
    <text x="161" y="109" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">신규/변경</text>
    <text x="161" y="118" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">요청문서 작성</text>
    <text x="161" y="138" text-anchor="middle" font-size="6" fill="#1d4998" font-weight="600">요청부서 / 업무서비스</text>
  </g>

  <line x1="204" y1="110" x2="222" y2="110" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 3. 요청문서 결재 상신 -->
  <rect x="222" y="95" width="84" height="30" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <circle cx="230" cy="103" r="6" fill="#00582c"/>
  <text x="230" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">3</text>
  <text x="264" y="113.5" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">요청문서 결재 상신</text>
  <text x="264" y="138" text-anchor="middle" font-size="6" fill="#6b6b66">요청부서 / GREEN NET</text>

  <line x1="306" y1="110" x2="324" y2="110" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 4. 요청문서 결재 승인 -->
  <rect x="324" y="95" width="84" height="30" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <circle cx="332" cy="103" r="6" fill="#00582c"/>
  <text x="332" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">4</text>
  <text x="366" y="113.5" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">요청문서 결재 승인</text>
  <text x="366" y="138" text-anchor="middle" font-size="6" fill="#6b6b66">요청부서 / GREEN NET</text>

  <line x1="408" y1="110" x2="426" y2="110" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 5. 벤더 자동 생성/변경 -->
  <rect x="426" y="95" width="92" height="30" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <circle cx="434" cy="103" r="6" fill="#00582c"/>
  <text x="434" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">5</text>
  <text x="472" y="109" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">벤더 자동</text>
  <text x="472" y="118" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">생성·변경</text>
  <text x="445" y="86" text-anchor="end" font-size="6" fill="#6b6b66">시스템 자동 / SAP</text>
  <text x="445" y="78" text-anchor="end" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR065')">ZMMR065</text>

  <!-- 오류 분기 -->
  <text x="525" y="78" font-size="6" fill="#D85A30" font-weight="500">오류</text>
  <path d="M 518 102 L 565 102 L 565 92" stroke="#D85A30" stroke-width="1" fill="none" marker-end="url(#arrow-orange)"/>

  <!-- 정상 → 7번 -->
  <text x="525" y="135" font-size="6" fill="#639922" font-weight="500">정상</text>
  <line x1="518" y1="118" x2="660" y2="118" stroke="#639922" stroke-width="1" marker-end="url(#arrow-green)"/>

  <!-- 6. 벤더 수정·등록 (오류 시) -->
  <rect x="540" y="35" width="80" height="56" rx="5" fill="#FFF4EE" stroke="#D85A30" stroke-width="0.5" stroke-dasharray="2,2"/>
  <circle cx="548" cy="43" r="6" fill="#D85A30"/>
  <text x="548" y="45.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">6</text>
  <text x="585" y="60" text-anchor="middle" font-size="7" font-weight="500" fill="#7A2F0F">벤더 수정·등록</text>
  <text x="585" y="73" text-anchor="middle" font-size="6" fill="#6b6b66">ERP팀 / SAP</text>
  <text x="585" y="83" text-anchor="middle" font-size="6.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR066')">ZMMR066</text>

  <!-- 6 → 5 재처리 -->
  <path d="M 540 63 L 500 63 L 500 95" stroke="#D85A30" stroke-width="1" fill="none" stroke-dasharray="3,2" marker-end="url(#arrow-orange)"/>
  <text x="503" y="73" font-size="6" fill="#D85A30">수정 후 재처리</text>

  <!-- 7. 요청문서 상태 조회 (클릭 — 업무서비스 BP 상태 조회 매뉴얼) -->
  <g style="cursor:pointer" onclick="openSystem('업무서비스 BP — 상태 조회')">
    <rect x="660" y="95" width="84" height="30" rx="5" fill="#ffffff" stroke="#1d4998" stroke-width="0.8"/>
    <circle cx="668" cy="103" r="6" fill="#00582c"/>
    <text x="668" y="105.5" text-anchor="middle" font-size="7" font-weight="700" fill="#ffffff">7</text>
    <text x="702" y="113.5" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">요청문서 상태 조회</text>
    <text x="702" y="138" text-anchor="middle" font-size="6" fill="#1d4998" font-weight="600">요청부서 / 업무서비스</text>
  </g>

  <!-- 범례 -->
  <g transform="translate(20, 185)">
    <rect x="0" y="0" width="14" height="9" rx="2" fill="#ffffff" stroke="#1d4998" stroke-width="0.8"/>
    <text x="20" y="7" font-size="7" fill="#6b6b66">사용자 작업 (클릭하여 매뉴얼 보기)</text>
    <rect x="170" y="0" width="14" height="9" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
    <text x="190" y="7" font-size="7" fill="#6b6b66">시스템 자동 처리</text>
    <rect x="295" y="0" width="14" height="9" rx="2" fill="#FFF4EE" stroke="#D85A30" stroke-width="0.5" stroke-dasharray="2,2"/>
    <text x="315" y="7" font-size="7" fill="#6b6b66">오류 발생 시 (옵션)</text>
  </g>
</svg>`;
}
