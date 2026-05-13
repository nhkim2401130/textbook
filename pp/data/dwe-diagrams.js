// ============================================================
// 동화기업 (DWE) PP 모듈 다이어그램
// ============================================================

function generateProductionPlanningDiagram(){
  return `<svg width="100%" viewBox="0 0 660 190" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 판매계획 수립 -->
  <rect x="16" y="65" width="64" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="48" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">판매계획 수립</text>
  <text x="48" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">영업팀 / Off-Line</text>
  <line x1="80" y1="77.5" x2="100" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 2-1. 재고 체크 (위) -->
  <rect x="100" y="48" width="64" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="132" y="62" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">재고 체크</text>
  <text x="132" y="43" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="132" y="34" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MB52')">MB52</text>

  <!-- 2-2. Capacity 체크 (아래) -->
  <rect x="100" y="82" width="64" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="132" y="96" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">Capacity 체크</text>
  <text x="132" y="117" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀 / SAP</text>
  <line x1="164" y1="77.5" x2="184" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 3. 장기 생산 계획 -->
  <rect x="184" y="65" width="70" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="219" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">장기 생산 계획</text>
  <text x="219" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">구매팀</text>
  <line x1="254" y1="77.5" x2="274" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 4-1. 재고이전 계획 (위) -->
  <rect x="274" y="48" width="64" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="306" y="62" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">재고이전 계획</text>
  <text x="306" y="43" text-anchor="middle" font-size="6" fill="#6b6b66">구매팀</text>

  <!-- 4-2. 원재료 소요 (아래) -->
  <rect x="274" y="82" width="64" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="306" y="96" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">원재료 소요</text>
  <text x="306" y="117" text-anchor="middle" font-size="6" fill="#6b6b66">구매팀</text>
  <line x1="338" y1="77.5" x2="358" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 5. S&OP 회의 -->
  <rect x="358" y="65" width="64" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="390" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">S&amp;OP 회의</text>
  <text x="390" y="99" text-anchor="middle" font-size="6" fill="#6b6b66">S&amp;OP팀</text>
  <line x1="422" y1="77.5" x2="442" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 6. 재고 점검 -->
  <rect x="442" y="65" width="64" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="474" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">재고 점검</text>
  <text x="474" y="60" text-anchor="middle" font-size="6" fill="#6b6b66">S&amp;OP팀</text>
  <text x="450" y="97" font-size="6" fill="#639922" font-weight="500">Enough</text>
  <line x1="474" y1="90" x2="474" y2="135" stroke="#639922" stroke-width="1" marker-end="url(#arrow)"/>
  <text x="507" y="74" font-size="6" fill="#D85A30" font-weight="500">Not enough</text>
  <line x1="506" y1="77.5" x2="540" y2="77.5" stroke="#D85A30" stroke-width="1" marker-end="url(#arrow)"/>

  <!-- 7. 원재료 구매요청 -->
  <rect x="540" y="65" width="78" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="579" y="78" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">원재료 구매요청</text>
  <text x="579" y="60" text-anchor="middle" font-size="6" fill="#6b6b66">구매팀 / SAP</text>
  <text x="579" y="53" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ME51N')">ME51N</text>
  <path d="M 579 90 L 579 125 L 474 125" stroke="#6b6b66" stroke-width="1" fill="none" marker-end="url(#arrow)"/>

  <!-- 8. 생산 계획 -->
  <rect x="426" y="135" width="96" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="474" y="149" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">생산 계획</text>
  <text x="474" y="170" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="474" y="179" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('CO01')">CO01</text>
</svg>`;
}

function generateYearlyMasterDiagram(){
  return `<svg width="100%" viewBox="0 0 660 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 연간 계획 수립 -->
  <rect x="10" y="65" width="65" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="42.5" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">연간 계획 수립</text>
  <text x="42.5" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀</text>
  <line x1="75" y1="77.5" x2="95" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 2. 데이터 추출 -->
  <rect x="95" y="65" width="65" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="127.5" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">데이터 추출</text>
  <text x="127.5" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="127.5" y="109" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('ZPPR002')">ZPPR002</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZPPR003')">ZPPR003</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZPPR004')">ZPPR004</tspan>
  </text>
  <line x1="160" y1="77.5" x2="180" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 3. 필업시트 생성 -->
  <rect x="180" y="65" width="70" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="215" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">필업시트 생성</text>
  <text x="215" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">생산관리팀 / Excel</text>
  <line x1="250" y1="77.5" x2="270" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 4. 필업시트 점검 -->
  <rect x="270" y="65" width="70" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="305" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">필업시트 점검</text>
  <text x="305" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">SCM팀</text>
  <line x1="340" y1="77.5" x2="360" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 5. 데이터 업로드 -->
  <rect x="360" y="65" width="70" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="395" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">데이터 업로드</text>
  <text x="395" y="101" text-anchor="middle" font-size="6" fill="#6b6b66">SCM팀 / SAP</text>
  <text x="395" y="109" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('ZPPB002')">ZPPB002</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZPPB003')">ZPPB003</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZPPB004')">ZPPB004</tspan>
  </text>
  <line x1="430" y1="77.5" x2="450" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 6. 품의 승인 -->
  <rect x="450" y="65" width="60" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="480" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">품의 승인</text>
  <text x="480" y="60" text-anchor="middle" font-size="6" fill="#6b6b66">경영관리팀</text>
  <text x="455" y="97" font-size="6" fill="#639922" font-weight="500">승인(Y)</text>
  <line x1="480" y1="90" x2="480" y2="125" stroke="#639922" stroke-width="1" marker-end="url(#arrow2)"/>
  <text x="515" y="74" font-size="6" fill="#D85A30" font-weight="500">반려(N)</text>
  <line x1="510" y1="77.5" x2="545" y2="77.5" stroke="#D85A30" stroke-width="1" marker-end="url(#arrow2)"/>

  <!-- 7. 삭제 플래깅 -->
  <rect x="545" y="65" width="70" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="580" y="79" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">삭제 플래깅</text>
  <text x="580" y="60" text-anchor="middle" font-size="6" fill="#6b6b66">SCM팀 / SAP</text>
  <text x="580" y="53" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MM06')">MM06</text>

  <!-- 8. 표준원가 생성 -->
  <rect x="430" y="125" width="100" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="480" y="139" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">표준원가 생성</text>
  <text x="480" y="160" text-anchor="middle" font-size="6" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="480" y="169" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('CK40N')">CK40N</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('CK24')">CK24</tspan>
  </text>
</svg>`;
}

function generateMaterialMasterGeneralDiagram(){
  return `<svg width="100%" viewBox="0 0 900 200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 요청 자재 확인 -->
  <rect x="10" y="65" width="90" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="55" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">요청 자재 확인</text>
  <text x="55" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">영업팀 / 생산관리팀</text>
  <text x="55" y="110" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR001')">ZPPR001</text>
  <line x1="100" y1="77.5" x2="125" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 2. 기안 요청 -->
  <rect x="125" y="65" width="80" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="165" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">기안 요청</text>
  <text x="165" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀</text>
  <line x1="205" y1="77.5" x2="230" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 3. 자재특성값 입력 -->
  <rect x="230" y="65" width="100" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="280" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">자재특성값 입력</text>
  <text x="280" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="280" y="110" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('ZSTR201')">ZSTR201</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZSTR202')">ZSTR202</tspan>
  </text>
  <line x1="330" y1="77.5" x2="355" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 4. 마스터데이터 생성 -->
  <rect x="355" y="65" width="110" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="410" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">마스터데이터 생성</text>
  <text x="410" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="410" y="110" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZSTR203')">ZSTR203</text>
  <line x1="465" y1="77.5" x2="515" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 5. 품의 승인 -->
  <path d="M 530 65 L 545 77.5 L 530 90 L 515 77.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="530" y="81" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">품의승인</text>

  <!-- Y: 표준원가 생성 -->
  <text x="535" y="62" font-size="7" fill="#639922" font-weight="500">Y</text>
  <path d="M 530 65 L 530 32.5 L 585 32.5" stroke="#639922" stroke-width="1" fill="none" marker-end="url(#arrow3)"/>
  <rect x="585" y="20" width="110" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="640" y="34" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">표준원가 생성</text>
  <text x="640" y="15" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="640" y="5" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('CK40N')">CK40N</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('CK11N')">CK11N</tspan>
  </text>
  <line x1="695" y1="32.5" x2="755" y2="32.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 6. 반복 제조 -->
  <path d="M 770 20 L 785 32.5 L 770 45 L 755 32.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="770" y="31" text-anchor="middle" font-size="7.5" font-weight="500" fill="#0a0a0a">반복</text>
  <text x="770" y="40" text-anchor="middle" font-size="7.5" font-weight="500" fill="#0a0a0a">제조</text>
  <text x="785" y="30" font-size="7" fill="#639922" font-weight="500">Y</text>
  <line x1="785" y1="32.5" x2="815" y2="32.5" stroke="#639922" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 7. 예비원가추정 -->
  <rect x="815" y="20" width="60" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="845" y="34" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">예비원가추정</text>
  <text x="845" y="15" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="845" y="5" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('KKF6M')">KKF6M</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('MF30')">MF30</tspan>
  </text>
  <line x1="860" y1="45" x2="860" y2="70" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow3)"/>

  <!-- 8. 연계시스템 인터페이스 -->
  <rect x="790" y="70" width="80" height="40" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="830" y="89" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">연계시스템</text>
  <text x="830" y="99" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">인터페이스</text>
  <text x="830" y="122" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="830" y="133" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR005')">ZPPR005</text>
  <text x="775" y="48" font-size="7" fill="#D85A30" font-weight="500">N</text>
  <path d="M 770 45 L 770 90 L 790 90" stroke="#D85A30" stroke-width="1" fill="none" marker-end="url(#arrow3)"/>

  <!-- N: 삭제 플래깅 -->
  <text x="535" y="103" font-size="7" fill="#D85A30" font-weight="500">N</text>
  <line x1="530" y1="90" x2="530" y2="145" stroke="#D85A30" stroke-width="1" marker-end="url(#arrow3)"/>
  <rect x="475" y="145" width="110" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="530" y="159" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">삭제 플래깅</text>
  <text x="530" y="181" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="530" y="189" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MM06')">MM06</text>
</svg>`;
}

function generateMaterialMasterBulkDiagram(){
  return `<svg width="100%" viewBox="0 0 950 240" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 요청 자재 확인 -->
  <rect x="10" y="65" width="100" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="60" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">요청 자재 확인</text>
  <text x="60" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">영업팀 / 생산관리팀</text>
  <text x="60" y="110" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR001')">ZPPR001</text>
  <line x1="110" y1="77.5" x2="135" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 2. 필업시트 대량자재생성 -->
  <rect x="135" y="65" width="120" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="195" y="74" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">필업시트 이용한</text>
  <text x="195" y="82" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">대량자재생성</text>
  <text x="195" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">SCM팀 / SAP</text>
  <text x="195" y="110" text-anchor="middle" font-size="6.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('ZSTB002')">ZSTB002</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZSTB003')">ZSTB003</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZSTB004')">ZSTB004</tspan>
  </text>
  <line x1="255" y1="77.5" x2="285" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 3. 반복제조 여부 -->
  <path d="M 315 65 L 330 77.5 L 315 90 L 300 77.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="315" y="80" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">반복제조</text>
  <text x="315" y="89" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">여부</text>
  <text x="335" y="75" font-size="7" fill="#639922" font-weight="500">Y</text>
  <line x1="330" y1="77.5" x2="360" y2="77.5" stroke="#639922" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 4. 원가취합처 생성 -->
  <rect x="360" y="65" width="105" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="412.5" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">원가취합처 생성</text>
  <text x="412.5" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">SCM팀 / SAP</text>
  <text x="412.5" y="110" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('KKF6M')">KKF6M</text>
  <line x1="465" y1="77.5" x2="495" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <text x="320" y="93" font-size="7" fill="#6b6b66" font-weight="500">N</text>
  <path d="M 315 90 L 315 125 L 552.5 125 L 552.5 90" stroke="#6b6b66" stroke-width="1" fill="none" marker-end="url(#arrow4)"/>

  <!-- 5. 품의 진행 -->
  <rect x="495" y="65" width="95" height="25" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="542.5" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">품의 진행</text>
  <text x="542.5" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀</text>
  <line x1="590" y1="77.5" x2="620" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 6. 승인 여부 -->
  <path d="M 650 65 L 665 77.5 L 650 90 L 635 77.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="650" y="81" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">승인여부</text>
  <text x="650" y="58" text-anchor="middle" font-size="6.5" fill="#6b6b66">경영관리팀</text>
  <text x="655" y="62" font-size="7" fill="#639922" font-weight="500">Y</text>
  <path d="M 650 65 L 650 32.5 L 700 32.5" stroke="#639922" stroke-width="1" fill="none" marker-end="url(#arrow4)"/>

  <!-- 7. 표준원가 생성 -->
  <rect x="700" y="20" width="105" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="752.5" y="34" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">표준원가 생성</text>
  <text x="752.5" y="15" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="752.5" y="6" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('CK40N')">CK40N</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('CK11N')">CK11N</tspan>
  </text>
  <line x1="805" y1="32.5" x2="835" y2="32.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 8. 반복제조 -->
  <path d="M 865 20 L 880 32.5 L 865 45 L 850 32.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="865" y="35" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">반복제조</text>
  <text x="885" y="30" font-size="7" fill="#639922" font-weight="500">Y</text>
  <line x1="880" y1="32.5" x2="910" y2="32.5" stroke="#639922" stroke-width="1" marker-end="url(#arrow4)"/>

  <!-- 9. 예비원가추정 -->
  <rect x="910" y="20" width="35" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="927.5" y="29" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">예비원가</text>
  <text x="927.5" y="38" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">추정</text>
  <text x="927.5" y="15" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀</text>
  <text x="927.5" y="6" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MF30')">MF30</text>
  <line x1="927.5" y1="45" x2="927.5" y2="70" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow4)"/>

  <text x="870" y="48" font-size="7" fill="#6b6b66" font-weight="500">N</text>
  <path d="M 865 45 L 865 92.5 L 910 92.5" stroke="#6b6b66" stroke-width="1" fill="none" marker-end="url(#arrow4)"/>

  <!-- 10. 연계시스템 인터페이스 -->
  <rect x="910" y="70" width="35" height="45" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="927.5" y="92" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">연계시스템</text>
  <text x="927.5" y="101" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A">인터페이스</text>
  <text x="927.5" y="127" text-anchor="middle" font-size="6.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="927.5" y="137" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('ZPPR002')">ZPPR002</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('ZPPR004')">ZPPR004</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('C223')">C223</tspan>
  </text>

  <!-- N: 삭제 플래깅 -->
  <text x="655" y="93" font-size="7" fill="#D85A30" font-weight="500">N</text>
  <line x1="650" y1="90" x2="650" y2="165" stroke="#D85A30" stroke-width="1" marker-end="url(#arrow4)"/>
  <rect x="595" y="165" width="110" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="650" y="179" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">삭제 플래깅</text>
  <text x="650" y="201" text-anchor="middle" font-size="7" fill="#6b6b66">경영관리팀 / SAP</text>
  <text x="650" y="209" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MM06')">MM06</text>
</svg>`;
}

function generateProductionOrder1Diagram(){
  return `<svg width="100%" viewBox="0 0 760 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 장기 생산계획 체크 -->
  <rect x="10" y="65" width="110" height="25" rx="12" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="65" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#27500A">장기 생산계획 체크</text>
  <text x="65" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / Off-Line</text>
  <line x1="120" y1="77.5" x2="145" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow5)"/>

  <!-- 2. 원재료 소요량 계산 -->
  <rect x="145" y="65" width="120" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="205" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">원재료 소요량 계산</text>
  <text x="205" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / Off-Line</text>
  <line x1="265" y1="77.5" x2="290" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow5)"/>

  <!-- 3. 재고 확인 -->
  <rect x="290" y="65" width="90" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="335" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">재고 확인</text>
  <text x="335" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="335" y="110" text-anchor="middle" font-size="6.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('MB52')">MB52</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('MB5B')">MB5B</tspan>
    <tspan fill="#6b6b66"> / </tspan>
    <tspan style="cursor:pointer" onclick="openTcode('MM8E')">MM8E</tspan>
  </text>
  <line x1="380" y1="77.5" x2="405" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow5)"/>

  <!-- 4. 재고량 확인 -->
  <path d="M 435 65 L 450 77.5 L 435 90 L 420 77.5 Z" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="435" y="81" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a">재고량 확인</text>
  <text x="455" y="75" font-size="7" fill="#639922" font-weight="500">Y</text>
  <line x1="450" y1="77.5" x2="475" y2="77.5" stroke="#639922" stroke-width="1" marker-end="url(#arrow5)"/>
  <text x="440" y="93" font-size="7" fill="#6b6b66" font-weight="500">N</text>
  <line x1="435" y1="90" x2="435" y2="145" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow5)"/>

  <rect x="380" y="145" width="110" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="435" y="159" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">구매 계획 점검</text>
  <text x="435" y="181" text-anchor="middle" font-size="7" fill="#6b6b66">SCM팀 / SAP</text>
  <text x="435" y="189" text-anchor="middle" font-size="7" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ME51N')">ME51N</text>

  <!-- 5. 오더 생성 및 생산 실행 결정 -->
  <rect x="475" y="65" width="130" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="540" y="74" text-anchor="middle" font-size="7.5" font-weight="500" fill="#0a0a0a">오더 생성 및</text>
  <text x="540" y="83" text-anchor="middle" font-size="7.5" font-weight="500" fill="#0a0a0a">생산 실행 결정</text>
  <text x="540" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀</text>
  <line x1="605" y1="77.5" x2="630" y2="77.5" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrow5)"/>

  <!-- 6. 단기계획 수립 -->
  <rect x="630" y="65" width="100" height="25" rx="5" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="680" y="79" text-anchor="middle" font-size="8" font-weight="500" fill="#0a0a0a">단기계획 수립</text>
  <text x="680" y="101" text-anchor="middle" font-size="7" fill="#6b6b66">생산관리팀</text>
</svg>`;
}

function generateProductionOrder2Diagram(){
  return `<svg width="100%" viewBox="0 0 680 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrow6g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#27500A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#888780" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <text x="62"  y="11" text-anchor="middle" font-size="6.5" fill="#888780">반복제조</text>
  <text x="185" y="11" text-anchor="middle" font-size="6.5" fill="#888780">SF시스템 활용 공장</text>
  <text x="330" y="11" text-anchor="middle" font-size="6.5" fill="#27500A" font-weight="600">마루공장 ★</text>
  <text x="490" y="11" text-anchor="middle" font-size="6.5" fill="#888780">MRP</text>

  <rect x="16" y="18" width="92" height="24" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="62" y="30" text-anchor="middle" font-size="6.5" fill="#0a0a0a">반복제조 생산 유무 확인</text>
  <text x="62" y="47" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀</text>
  <line x1="62" y1="55" x2="62" y2="280" stroke="#888780" stroke-width="0.5"/>
  <line x1="62" y1="280" x2="173" y2="280" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <rect x="130" y="18" width="110" height="24" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="185" y="30" text-anchor="middle" font-size="6.5" fill="#0a0a0a">생산스케줄 시스템 입력</text>
  <text x="185" y="47" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SF시스템</text>
  <line x1="185" y1="42" x2="185" y2="68" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <rect x="130" y="68" width="110" height="22" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="185" y="79" text-anchor="middle" font-size="6.5" fill="#0a0a0a">SF 기반 오더 생성</text>
  <text x="185" y="96" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SF시스템</text>
  <line x1="185" y1="90" x2="185" y2="124" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <rect x="280" y="13" width="100" height="66" rx="7" fill="#EAF3DE" stroke="#639922" stroke-width="1.2" stroke-dasharray="4 2"/>
  <rect x="287" y="19" width="86" height="22" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="330" y="30" text-anchor="middle" font-size="6.5" font-weight="500" fill="#27500A" dominant-baseline="central">생산오더 직접 생성</text>
  <text x="330" y="47" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="330" y="58" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('CO01')">CO01</text>
  <line x1="330" y1="79" x2="330" y2="124" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <rect x="430" y="18" width="120" height="24" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="490" y="30" text-anchor="middle" font-size="6.5" fill="#0a0a0a">MRP 통한 계획오더 생성</text>
  <text x="490" y="47" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="490" y="56" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('MD01')">MD01</tspan>
  </text>
  <line x1="490" y1="42" x2="490" y2="78" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <rect x="430" y="78" width="120" height="22" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="490" y="89" text-anchor="middle" font-size="6.5" fill="#0a0a0a">계획오더 → 생산오더</text>
  <text x="490" y="106" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <text x="490" y="115" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600">
    <tspan style="cursor:pointer" onclick="openTcode('MD11')">MD11</tspan>
  </text>
  <line x1="490" y1="100" x2="490" y2="124" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <line x1="185" y1="124" x2="490" y2="124" stroke="#888780" stroke-width="0.5"/>
  <line x1="304" y1="124" x2="330" y2="124" stroke="#27500A" stroke-width="1.5"/>
  <line x1="304" y1="124" x2="304" y2="138" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <rect x="224" y="138" width="160" height="28" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="304" y="152" text-anchor="middle" font-size="6.5" font-weight="500" fill="#0a0a0a" dominant-baseline="central">오더 인터페이스 (ZPPR006)</text>
  <text x="304" y="172" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <line x1="304" y1="166" x2="304" y2="180" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <path d="M304,180 L340,200 L304,220 L268,200 Z" fill="none" stroke="#888780" stroke-width="0.5"/>
  <text x="304" y="196" text-anchor="middle" font-size="6" fill="#0a0a0a" dominant-baseline="central">다른 시스템으로</text>
  <text x="304" y="206" text-anchor="middle" font-size="6" fill="#0a0a0a" dominant-baseline="central">오더 인터페이스?</text>

  <text x="345" y="197" font-size="6.5" fill="#27500A" font-weight="600">Y</text>
  <line x1="340" y1="200" x2="374" y2="200" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <rect x="374" y="178" width="110" height="22" rx="5" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="429" y="189" text-anchor="middle" font-size="6.5" font-weight="600" fill="#27500A" dominant-baseline="central">WMS (마루공장)</text>
  <text x="429" y="207" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / WMS</text>

  <rect x="374" y="218" width="110" height="22" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="429" y="229" text-anchor="middle" font-size="6.5" fill="#6b6b66" dominant-baseline="central">Prod-IQ (일부 공장)</text>
  <text x="429" y="247" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / Prod-IQ</text>

  <line x1="484" y1="200" x2="630" y2="200" stroke="#27500A" stroke-width="1.5"/>
  <line x1="630" y1="200" x2="630" y2="280" stroke="#27500A" stroke-width="1.5"/>
  <line x1="630" y1="280" x2="307" y2="280" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <text x="262" y="197" text-anchor="end" font-size="6.5" fill="#6b6b66">N</text>
  <line x1="268" y1="200" x2="234" y2="200" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>
  <rect x="114" y="188" width="120" height="24" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="174" y="200" text-anchor="middle" font-size="6.5" font-weight="500" fill="#0a0a0a" dominant-baseline="central">SAP상의 오더 관리</text>
  <text x="174" y="218" text-anchor="middle" font-size="5.5" fill="#6b6b66">생산관리팀 / SAP</text>
  <line x1="174" y1="212" x2="174" y2="280" stroke="#27500A" stroke-width="1.5"/>
  <line x1="174" y1="280" x2="301" y2="280" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <circle cx="304" cy="280" r="2.5" fill="#27500A"/>
  <line x1="304" y1="280" x2="304" y2="294" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <path d="M304,294 L340,312 L304,330 L268,312 Z" fill="none" stroke="#888780" stroke-width="0.5"/>
  <text x="304" y="308" text-anchor="middle" font-size="6" fill="#0a0a0a" dominant-baseline="central">백플러시</text>
  <text x="304" y="318" text-anchor="middle" font-size="6" fill="#0a0a0a" dominant-baseline="central">프로세스 체크</text>

  <text x="344" y="309" text-anchor="start" font-size="6.5" fill="#6b6b66">N</text>
  <line x1="340" y1="312" x2="380" y2="312" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>
  <rect x="380" y="300" width="82" height="24" rx="5" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.5"/>
  <text x="421" y="312" text-anchor="middle" font-size="6.5" font-weight="500" fill="#0a0a0a" dominant-baseline="central">Regular Consumption</text>
  <line x1="421" y1="324" x2="421" y2="356" stroke="#888780" stroke-width="0.5"/>
  <line x1="421" y1="356" x2="340" y2="356" stroke="#888780" stroke-width="0.5" marker-end="url(#arrow6)"/>

  <text x="283" y="342" text-anchor="middle" font-size="6.5" fill="#27500A" font-weight="600">Y</text>
  <line x1="304" y1="330" x2="304" y2="344" stroke="#27500A" stroke-width="1.5" marker-end="url(#arrow6g)"/>

  <rect x="267" y="344" width="74" height="24" rx="12" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="304" y="356" text-anchor="middle" font-size="7.5" font-weight="600" fill="#27500A" dominant-baseline="central">생산</text>

  <!-- 범례 -->
  <line x1="16" y1="390" x2="32" y2="390" stroke="#27500A" stroke-width="1.5"/>
  <text x="37" y="394" font-size="6" fill="#27500A" dominant-baseline="central">마루공장 프로세스</text>
  <line x1="160" y1="390" x2="176" y2="390" stroke="#888780" stroke-width="0.5"/>
  <text x="181" y="394" font-size="6" fill="#6b6b66" dominant-baseline="central">참고용</text>
  <rect x="298" y="386" width="8" height="8" rx="1.5" fill="#EAF3DE" stroke="#639922" stroke-width="0.8"/>
  <text x="310" y="394" font-size="6" fill="#27500A" dominant-baseline="central">마루공장 적용</text>
</svg>`;
}

function generateProductionOrderResultDiagram(){
  return `<svg width="100%" viewBox="0 0 960 240" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#6b6b66" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrRg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#639922" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrRr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M2 1L8 5L2 9" fill="none" stroke="#D85A30" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>

  <!-- 1. 생산 완료 -->
  <rect x="10" y="89" width="80" height="32" rx="16" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="50" y="105" text-anchor="middle" font-size="7.5" font-weight="500" fill="#27500A" dominant-baseline="central">생산 완료</text>
  <line x1="90" y1="105" x2="110" y2="105" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrR)"/>

  <!-- 2. 품질관리 분기 -->
  <polygon points="152,82 196,105 152,128 108,105" fill="#fff8e5" stroke="#b8860b" stroke-width="0.6"/>
  <text x="152" y="100" text-anchor="middle" font-size="6" fill="#6b5310" dominant-baseline="central">시스템</text>
  <text x="152" y="110" text-anchor="middle" font-size="6" fill="#6b5310" dominant-baseline="central">품질관리?</text>

  <!-- Y → 위 WMS -->
  <text x="162" y="75" font-size="6.5" fill="#639922" font-weight="500">Y</text>
  <path d="M152 82 L152 50 L240 50" fill="none" stroke="#639922" stroke-width="1" marker-end="url(#arrRg)"/>
  <rect x="240" y="34" width="90" height="32" rx="6" fill="#f5f5f2" stroke="#b0b0a8" stroke-width="0.6"/>
  <text x="285" y="50" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a" dominant-baseline="central">WMS에서 관리</text>
  <text x="285" y="25" text-anchor="middle" font-size="6" fill="#6b6b66">WMS</text>
  <path d="M330 50 L368 50 L368 89" fill="none" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrR)"/>

  <!-- N → 합류 -->
  <text x="100" y="135" font-size="6.5" fill="#6b6b66" font-weight="500">N</text>
  <path d="M152 128 L152 160 L368 160 L368 121" fill="none" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrR)"/>

  <!-- 3. 생산 실적 및 재고 확인 -->
  <rect x="330" y="89" width="100" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="380" y="101" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a" dominant-baseline="central">생산 실적 및</text>
  <text x="380" y="112" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a" dominant-baseline="central">재고 확인</text>
  <text x="380" y="80" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MB51')">MB51</text>
  <text x="410" y="80" text-anchor="middle" font-size="6" fill="#6b6b66"> / </text>
  <text x="432" y="80" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('MB52')">MB52</text>
  <line x1="430" y1="105" x2="450" y2="105" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrR)"/>

  <!-- 4. 에러 체크 분기 -->
  <polygon points="494,82 538,105 494,128 450,105" fill="#fff8e5" stroke="#b8860b" stroke-width="0.6"/>
  <text x="494" y="100" text-anchor="middle" font-size="6.5" fill="#6b5310" dominant-baseline="central">에러</text>
  <text x="494" y="111" text-anchor="middle" font-size="6.5" fill="#6b5310" dominant-baseline="central">체크</text>

  <!-- Error → 프로세스 중단 -->
  <text x="499" y="140" font-size="6.5" fill="#D85A30" font-weight="500">Error</text>
  <path d="M494 128 L494 185" fill="none" stroke="#D85A30" stroke-width="1" marker-end="url(#arrRr)"/>
  <rect x="434" y="185" width="120" height="32" rx="6" fill="#fdecec" stroke="#a02020" stroke-width="0.6"/>
  <text x="494" y="201" text-anchor="middle" font-size="7.5" font-weight="500" fill="#791F1F" dominant-baseline="central">프로세스 중단</text>

  <!-- Normal → 결과 점검 -->
  <text x="542" y="100" font-size="6.5" fill="#639922" font-weight="500">Normal</text>
  <line x1="538" y1="105" x2="558" y2="105" stroke="#639922" stroke-width="1" marker-end="url(#arrRg)"/>

  <!-- 5. 결과 점검 및 입력 -->
  <rect x="558" y="89" width="110" height="32" rx="6" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="613" y="101" text-anchor="middle" font-size="7" font-weight="500" fill="#27500A" dominant-baseline="central">결과 점검 및 입력</text>
  <text x="613" y="112" text-anchor="middle" font-size="6.5" font-weight="500" fill="#27500A" dominant-baseline="central">Smart Factory</text>
  <text x="585" y="80" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR011')">ZPPR011</text>
  <text x="613" y="80" text-anchor="middle" font-size="5.5" fill="#6b6b66"> / </text>
  <text x="641" y="80" text-anchor="middle" font-size="5.5" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR018')">ZPPR018</text>
  <line x1="668" y1="105" x2="688" y2="105" stroke="#6b6b66" stroke-width="1" marker-end="url(#arrR)"/>

  <!-- 6. 생산 가동 및 중단 실적 확인 -->
  <rect x="688" y="89" width="110" height="32" rx="6" fill="#ffffff" stroke="#6b6b66" stroke-width="0.6"/>
  <text x="743" y="101" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a" dominant-baseline="central">생산 가동 및</text>
  <text x="743" y="112" text-anchor="middle" font-size="7" font-weight="500" fill="#0a0a0a" dominant-baseline="central">중단 실적 확인</text>
  <text x="743" y="80" text-anchor="middle" font-size="6" fill="#378ADD" font-weight="600" style="cursor:pointer" onclick="openTcode('ZPPR041')">ZPPR041</text>
  <line x1="798" y1="105" x2="818" y2="105" stroke="#639922" stroke-width="1" marker-end="url(#arrRg)"/>

  <!-- 7. 생산 오더 관리 종료 -->
  <rect x="818" y="89" width="130" height="32" rx="16" fill="#EAF3DE" stroke="#639922" stroke-width="0.6"/>
  <text x="883" y="105" text-anchor="middle" font-size="7.5" font-weight="500" fill="#27500A" dominant-baseline="central">생산 오더 관리 종료</text>

  <!-- 범례 -->
  <rect x="10" y="210" width="8" height="8" rx="2" fill="#EAF3DE" stroke="#639922" stroke-width="0.5"/>
  <text x="22" y="214" font-size="7" fill="#6b6b66" dominant-baseline="central">핵심 실행 단계</text>
  <rect x="120" y="210" width="8" height="8" rx="2" fill="#ffffff" stroke="#6b6b66" stroke-width="0.5"/>
  <text x="132" y="214" font-size="7" fill="#6b6b66" dominant-baseline="central">일반 단계</text>
  <polygon points="233,210 241,214 233,218 225,214" fill="#fff8e5" stroke="#b8860b" stroke-width="0.5"/>
  <text x="247" y="214" font-size="7" fill="#6b6b66" dominant-baseline="central">분기점 (Y/N)</text>
  <rect x="340" y="210" width="8" height="8" rx="2" fill="#fdecec" stroke="#a02020" stroke-width="0.5"/>
  <text x="352" y="214" font-size="7" fill="#6b6b66" dominant-baseline="central">에러/중단</text>
</svg>`;
}
