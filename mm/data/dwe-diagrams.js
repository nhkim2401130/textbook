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
  return `<svg width="100%" viewBox="0 0 880 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrowBP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrowBPg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#639922" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 벤더 등록 여부 조회 -->
  <rect x="10" y="70" width="100" height="32" rx="6" fill="#e8edf5" stroke="#1d4998" stroke-width="0.6"/>
  <text x="60" y="83" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">벤더 등록</text>
  <text x="60" y="93" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">여부 조회</text>
  <text x="60" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">요청부서 / 업무서비스</text>
  <line x1="110" y1="86" x2="130" y2="86" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowBP)"/>

  <!-- 2. 신규/변경 요청문서 작성 -->
  <rect x="130" y="70" width="110" height="32" rx="6" fill="#e8edf5" stroke="#1d4998" stroke-width="0.6"/>
  <text x="185" y="83" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">신규/변경</text>
  <text x="185" y="93" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">요청문서 작성</text>
  <text x="185" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">요청부서 / 업무서비스</text>
  <line x1="240" y1="86" x2="260" y2="86" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowBP)"/>

  <!-- 3. 결재 상신 -->
  <rect x="260" y="70" width="90" height="32" rx="6" fill="#e8edf5" stroke="#1d4998" stroke-width="0.6"/>
  <text x="305" y="83" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">결재 상신</text>
  <text x="305" y="93" text-anchor="middle" font-size="8" font-weight="500" fill="#0c447c">(그린넷)</text>
  <text x="305" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">요청부서</text>
  <line x1="350" y1="86" x2="370" y2="86" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrowBP)"/>

  <!-- 4. 결재 승인 -->
  <rect x="370" y="70" width="90" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="415" y="83" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">결재 승인</text>
  <text x="415" y="93" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">(그린넷)</text>
  <text x="415" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">결재선</text>
  <line x1="460" y1="86" x2="480" y2="86" stroke="#639922" stroke-width="1" marker-end="url(#arrowBPg)"/>

  <!-- 5. 벤더마스터 자동 반영 -->
  <rect x="480" y="70" width="110" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="535" y="83" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">벤더마스터</text>
  <text x="535" y="93" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">자동 반영</text>
  <text x="535" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">SAP 자동 (5분 이내)</text>
  <text x="535" y="61" text-anchor="middle" font-size="6.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR065')">ZMMR065</text>
  <line x1="590" y1="86" x2="610" y2="86" stroke="#639922" stroke-width="1" marker-end="url(#arrowBPg)"/>

  <!-- 6. 오류 발생 시 -->
  <path d="M 645 70 L 660 86 L 645 102 L 630 86 Z" fill="#fff8e5" stroke="#b8860b" stroke-width="0.6"/>
  <text x="645" y="89" text-anchor="middle" font-size="7" fill="#6b5310">오류?</text>

  <!-- Y: 오류 수정 재처리 -->
  <text x="665" y="84" font-size="6.5" fill="#D85A30">Y</text>
  <line x1="660" y1="86" x2="690" y2="86" stroke="#D85A30" stroke-width="1" marker-end="url(#arrowBP)"/>
  <rect x="690" y="70" width="90" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="735" y="83" text-anchor="middle" font-size="8" fill="#0a0a0a">오류 확인</text>
  <text x="735" y="93" text-anchor="middle" font-size="8" fill="#0a0a0a">수정·재처리</text>
  <text x="735" y="113" text-anchor="middle" font-size="6.5" fill="#6b6b66">SCM팀</text>
  <text x="735" y="61" text-anchor="middle" font-size="6.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZMMR066')">ZMMR066</text>

  <!-- N: 상태 조회 -->
  <text x="650" y="105" font-size="6.5" fill="#639922">N</text>
  <line x1="645" y1="102" x2="645" y2="140" stroke="#639922" stroke-width="1" marker-end="url(#arrowBP)"/>
  <rect x="590" y="140" width="110" height="32" rx="6" fill="#e8edf5" stroke="#1d4998" stroke-width="0.6"/>
  <text x="645" y="153" text-anchor="middle" font-size="8" fill="#0c447c">요청문서 상태 조회</text>
  <text x="645" y="163" text-anchor="middle" font-size="8" fill="#0c447c">(Completed 확인)</text>
  <text x="645" y="181" text-anchor="middle" font-size="6.5" fill="#6b6b66">요청부서 / 업무서비스</text>

  <!-- 범례 -->
  <rect x="10" y="168" width="8" height="8" rx="2" fill="#e8edf5" stroke="#1d4998" stroke-width="0.5"/>
  <text x="22" y="175" font-size="7" fill="#6b6b66">요청부서</text>
  <rect x="90" y="168" width="8" height="8" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="102" y="175" font-size="7" fill="#6b6b66">자동/승인</text>
  <rect x="170" y="168" width="8" height="8" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="182" y="175" font-size="7" fill="#6b6b66">SCM팀</text>
</svg>`;
}
