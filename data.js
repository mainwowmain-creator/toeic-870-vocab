// TOEIC 870+ 핵심 어휘 120선 (Day 1 ~ Day 6, 각 20단어)
window.TOEIC_DAYS = [
  { day: 1, title: '계약·협상·규정' },
  { day: 2, title: '재무·회계·예산' },
  { day: 3, title: '인사·채용·업무' },
  { day: 4, title: '마케팅·영업·고객' },
  { day: 5, title: '물류·생산·시설' },
  { day: 6, title: '870+ 고난도·패러프레이징' }
];

window.TOEIC_WORDS = [
  // ===================== DAY 1: 계약 · 협상 · 규정 =====================
  {
    id: 1, day: 1, word: 'abide by', ipa: '/əˈbaɪd baɪ/', pos: 'phr.',
    meaning: '(규칙·법·계약을) 준수하다, 따르다',
    collocation: 'abide by the regulations / terms',
    synonyms: 'comply with, adhere to, conform to',
    example: 'All contractors must abide by the safety guidelines established by the city.',
    translation: '모든 계약업체는 시가 제정한 안전 지침을 반드시 준수해야 합니다.',
    tip: 'Part 5에서 전치사 by와 짝지어 출제 (comply with / adhere to와 비교 출제)'
  },
  {
    id: 2, day: 1, word: 'stipulate', ipa: '/ˈstɪp.jə.leɪt/', pos: 'v.',
    meaning: '(계약 조건으로) 명기하다, 규정하다',
    collocation: 'stipulate that + 절 / stipulate a condition',
    synonyms: 'specify, mandate, require',
    example: 'The lease agreement stipulates that tenants must give 30 days notice before vacating.',
    translation: '임대 계약서는 세입자가 퇴거 30일 전에 통보해야 한다고 명기하고 있습니다.',
    tip: '계약서 지문(Part 7)에서 "The contract states/specifies"의 패러프레이징 정답 단골'
  },
  {
    id: 3, day: 1, word: 'binding', ipa: '/ˈbaɪn.dɪŋ/', pos: 'adj.',
    meaning: '법적 구속력이 있는, 의무적인',
    collocation: 'legally binding contract / agreement',
    synonyms: 'obligatory, enforceable, mandatory',
    example: 'Once both parties sign the document, it becomes a legally binding contract.',
    translation: '양 당사자가 문서에 서명하면 법적 구속력이 있는 계약이 됩니다.',
    tip: 'legally binding(법적 구속력이 있는) 연어로 Part 5/6 고빈출'
  },
  {
    id: 4, day: 1, word: 'ratify', ipa: '/ˈræt.ɪ.faɪ/', pos: 'v.',
    meaning: '(조약·협정을) 공식 비준하다, 승인하다',
    collocation: 'ratify an agreement / treaty',
    synonyms: 'approve, endorse, sanction',
    example: 'The board of directors voted unanimously to ratify the merger agreement.',
    translation: '이사회는 합병 협정을 공식 승인하기로 만장일치로 의결했습니다.',
    tip: '870+ 고득점 변별 어휘 — approve/confirm의 고급 패러프레이징'
  },
  {
    id: 5, day: 1, word: 'terminate', ipa: '/ˈtɜːr.mɪ.neɪt/', pos: 'v.',
    meaning: '(계약·고용을) 종료하다, 해지하다',
    collocation: 'terminate a contract / employment',
    synonyms: 'cancel, discontinue, end',
    example: 'Either party reserves the right to terminate the partnership with written notice.',
    translation: '양 당사자 모두 서면 통지를 통해 파트너십을 해지할 권리를 보유합니다.',
    tip: 'terminate vs. expire(자동 만료되다, 자동사) 구분 출제 주의'
  },
  {
    id: 6, day: 1, word: 'provision', ipa: '/prəˈvɪʒ.ən/', pos: 'n.',
    meaning: '(계약·법률의) 조항, 규정; 공급',
    collocation: 'under the provisions of / make provisions for',
    synonyms: 'clause, term, stipulation',
    example: 'Under the provisions of the warranty, defective parts will be replaced free of charge.',
    translation: '보증 조항에 따라 결함이 있는 부품은 무상으로 교체됩니다.',
    tip: '"공급"보다 토익에서는 "계약 조항(clause)" 의미로 압도적 출제'
  },
  {
    id: 7, day: 1, word: 'amendment', ipa: '/əˈmend.mənt/', pos: 'n.',
    meaning: '(법률·계약의) 수정, 개정(안)',
    collocation: 'propose an amendment / make an amendment to',
    synonyms: 'revision, modification, alteration',
    example: 'Any amendment to the original contract requires signatures from both executives.',
    translation: '원본 계약서의 어떠한 수정도 양측 임원의 서명을 필요로 합니다.',
    tip: '동사 amend(개정하다)와 파생어 amendment 함께 암기'
  },
  {
    id: 8, day: 1, word: 'arbitration', ipa: '/ˌɑːr.bɪˈtreɪ.ʃən/', pos: 'n.',
    meaning: '(분쟁의) 중재, 조정',
    collocation: 'resolve a dispute through arbitration',
    synonyms: 'mediation, settlement, negotiation',
    example: 'The labor union and management agreed to settle the wage dispute through arbitration.',
    translation: '노조와 경영진은 임금 분쟁을 중재를 통해 해결하기로 합의했습니다.',
    tip: '분쟁(dispute) 해결 지문에서 mediation과 함께 빈출'
  },
  {
    id: 9, day: 1, word: 'concession', ipa: '/kənˈseʃ.ən/', pos: 'n.',
    meaning: '(협상에서의) 양보; 영업권, 할인',
    collocation: 'make a concession / tax concession',
    synonyms: 'compromise, allowance, discount',
    example: 'Both sides had to make significant concessions to finalize the deal on time.',
    translation: '양측은 제때 거래를 마무리하기 위해 상당한 양보를 해야 했습니다.',
    tip: 'make a concession(양보하다) 콜로케이션 필수 암기'
  },
  {
    id: 10, day: 1, word: 'exclusively', ipa: '/ɪkˈskluː.sɪv.li/', pos: 'adv.',
    meaning: '독점적으로, 오로지 ~만을 위해',
    collocation: 'available exclusively to / sold exclusively at',
    synonyms: 'solely, solely for, only',
    example: 'This lounge is reserved exclusively for platinum-tier members.',
    translation: '이 라운지는 플래티넘 등급 회원 전용으로 예약되어 있습니다.',
    tip: 'Part 5 부사 어휘 단골 정답 (solely와 완벽한 동의어)'
  },
  {
    id: 11, day: 1, word: 'waive', ipa: '/weɪv/', pos: 'v.',
    meaning: '(수수료·권리를) 면제하다, 포기하다',
    collocation: 'waive the fee / waive a requirement',
    synonyms: 'exempt, forego, drop',
    example: 'The bank agreed to waive the annual membership fee for the first year.',
    translation: '은행은 첫해 연회비를 면제해 주기로 동의했습니다.',
    tip: 'Part 7에서 "free of charge / no fee required"의 패러프레이징으로 자주 등장'
  },
  {
    id: 12, day: 1, word: 'compliance', ipa: '/kəmˈplaɪ.əns/', pos: 'n.',
    meaning: '(법규·명령의) 준수, 따름',
    collocation: 'in compliance with / regulatory compliance',
    synonyms: 'adherence, conformity, obedience',
    example: 'All exported goods must be packaged in compliance with international standards.',
    translation: '모든 수출품은 국제 기준을 준수하여 포장되어야 합니다.',
    tip: 'in compliance with (= in accordance with) 전치사구 통째로 암기'
  },
  {
    id: 13, day: 1, word: 'infringe', ipa: '/ɪnˈfrɪndʒ/', pos: 'v.',
    meaning: '(권리·특허를) 침해하다, 위반하다',
    collocation: 'infringe on a patent / copyright infringement',
    synonyms: 'violate, breach, encroach on',
    example: 'The software firm filed a lawsuit claiming a rival infringed on its patent.',
    translation: '그 소프트웨어 회사는 경쟁사가 자사 특허를 침해했다고 주장하며 소송을 제기했습니다.',
    tip: '명사형 infringement(침해)와 함께 특허/저작권 지문 단골'
  },
  {
    id: 14, day: 1, word: 'confidentiality', ipa: '/ˌkɒn.fɪˌden.ʃiˈæl.ə.ti/', pos: 'n.',
    meaning: '기밀성, 비밀 유지',
    collocation: 'non-disclosure / confidentiality agreement',
    synonyms: 'privacy, secrecy, discretion',
    example: 'New hires are required to sign a strict confidentiality agreement during orientation.',
    translation: '신입 사원들은 오리엔테이션 중 엄격한 비밀유지계약서에 서명해야 합니다.',
    tip: 'confidential(기밀의) vs. confident(자신감 있는) 혼동 어휘 주의'
  },
  {
    id: 15, day: 1, word: 'contingent', ipa: '/kənˈtɪn.dʒənt/', pos: 'adj.',
    meaning: '~에 달려 있는, ~을 조건으로 하는',
    collocation: 'be contingent on / upon',
    synonyms: 'dependent on, conditional on, subject to',
    example: 'Final approval of the construction permit is contingent upon an environmental review.',
    translation: '건축 허가의 최종 승인은 환경 평가 결과에 달려 있습니다.',
    tip: 'be contingent on/upon = be dependent on (870+ 고빈출 형용사)'
  },
  {
    id: 16, day: 1, word: 'liable', ipa: '/ˈlaɪ.ə.bəl/', pos: 'adj.',
    meaning: '법적 책임이 있는; ~하기 쉬운',
    collocation: 'be held liable for / liability insurance',
    synonyms: 'responsible, accountable, answerable',
    example: 'The shipping carrier is not liable for delays caused by severe weather.',
    translation: '운송업체는 악천후로 인한 지연에 대해 법적 책임을 지지 않습니다.',
    tip: 'liable for(책임이 있는) vs. reliable(신뢰할 수 있는) 구분 필수'
  },
  {
    id: 17, day: 1, word: 'mutual', ipa: '/ˈmjuː.tʃu.əl/', pos: 'adj.',
    meaning: '상호 간의, 공동의',
    collocation: 'by mutual consent / mutual benefit',
    synonyms: 'reciprocal, shared, joint',
    example: 'The contract may be extended for another year by mutual agreement.',
    translation: '계약은 상호 합의를 통해 1년 더 연장될 수 있습니다.',
    tip: 'by mutual consent/agreement(상호 합의에 의해) 빈출 표현'
  },
  {
    id: 18, day: 1, word: 'unanimous', ipa: '/juːˈnæn.ɪ.məs/', pos: 'adj.',
    meaning: '만장일치의, 전원 동의의',
    collocation: 'unanimous decision / vote unanimously',
    synonyms: 'undivided, agreed, consensual',
    example: 'The committee reached a unanimous decision to relocate the headquarters.',
    translation: '위원회는 본사를 이전하기로 만장일치 결정을 내렸습니다.',
    tip: 'Part 7에서 "all members agreed"를 unanimous로 패러프레이징'
  },
  {
    id: 19, day: 1, word: 'revoke', ipa: '/rɪˈvoʊk/', pos: 'v.',
    meaning: '(면허·허가·자격을) 취소하다, 철회하다',
    collocation: 'revoke a license / access privileges',
    synonyms: 'withdraw, rescind, cancel',
    example: 'Management may revoke parking permits if employees violate facility rules.',
    translation: '직원이 시설 규정을 위반할 경우 경영진은 주차 허가증을 취소할 수 있습니다.',
    tip: '허가증(permit), 면허(license), 권한(privilege)과 함께 목적어로 등장'
  },
  {
    id: 20, day: 1, word: 'obligated', ipa: '/ˈɒb.lɪ.ɡeɪ.tɪd/', pos: 'adj.',
    meaning: '의무가 있는, ~해야 하는',
    collocation: 'be obligated to + 동사원형',
    synonyms: 'required, bound, compelled',
    example: 'Vendors are contractually obligated to deliver replacement units within 48 hours.',
    translation: '공급업체는 계약상 48시간 이내에 교체 제품을 배송할 의무가 있습니다.',
    tip: 'be obligated to V = be required to V (수동태 구조 숙지)'
  },

  // ===================== DAY 2: 재무 · 회계 · 예산 =====================
  {
    id: 21, day: 2, word: 'allocate', ipa: '/ˈæl.ə.keɪt/', pos: 'v.',
    meaning: '(예산·자원을) 할당하다, 배분하다',
    collocation: 'allocate funds to / budget allocation',
    synonyms: 'allot, assign, distribute',
    example: 'The CFO decided to allocate additional funds to the research and development team.',
    translation: '최고재무책임자는 연구개발팀에 추가 예산을 배정하기로 결정했습니다.',
    tip: 'allocate A to B (A를 B에 배정하다) 전치사 to와 함께 출제'
  },
  {
    id: 22, day: 2, word: 'reimburse', ipa: '/ˌriː.ɪmˈbɜːrs/', pos: 'v.',
    meaning: '(경비를) 상환하다, 변제하다',
    collocation: 'reimburse A for B / expense reimbursement',
    synonyms: 'repay, refund, compensate',
    example: 'The company will reimburse employees for all approved travel expenses.',
    translation: '회사는 승인된 모든 출장 경비를 직원들에게 상환해 줄 것입니다.',
    tip: '출장비 정산 지문 단골! reimburse + 사람 + for + 비용 구조 주의'
  },
  {
    id: 23, day: 2, word: 'discrepancy', ipa: '/dɪˈskrep.ən.si/', pos: 'n.',
    meaning: '(장부·수치의) 불일치, 차이',
    collocation: 'billing discrepancy / resolve a discrepancy',
    synonyms: 'inconsistency, mismatch, variance',
    example: 'Please contact accounting immediately if you notice any discrepancy on your invoice.',
    translation: '청구서에 불일치하는 내용이 있으면 즉시 회계팀에 연락해 주십시오.',
    tip: '청구서(invoice) 오류 이메일 지문에서 error의 고급 대체어로 빈출'
  },
  {
    id: 24, day: 2, word: 'fiscal', ipa: '/ˈfɪs.kəl/', pos: 'adj.',
    meaning: '회계의, 재정상의',
    collocation: 'fiscal year / fiscal quarter / fiscal policy',
    synonyms: 'financial, monetary, budgetary',
    example: 'Our revenue exceeded projections during the third fiscal quarter.',
    translation: '당사의 매출은 3분기 회계연도 동안 예상치를 초과했습니다.',
    tip: 'fiscal year(회계연도)는 토익 재무 보고서에서 거의 매 시험 등장'
  },
  {
    id: 25, day: 2, word: 'surplus', ipa: '/ˈsɜːr.plʌs/', pos: 'n.',
    meaning: '흑자, 잉여(물), 과잉',
    collocation: 'budget surplus / trade surplus',
    synonyms: 'excess, oversupply, remainder',
    example: 'Thanks to cost-cutting measures, the department ended the year with a budget surplus.',
    translation: '비용 절감 조치 덕분에 해당 부서는 예산 흑자로 한 해를 마감했습니다.',
    tip: '반의어 deficit(적자)와 함께 재무 기사 지문 필수 쌍둥이 어휘'
  },
  {
    id: 26, day: 2, word: 'deficit', ipa: '/ˈdef.ɪ.sɪt/', pos: 'n.',
    meaning: '적자, 부족액',
    collocation: 'budget deficit / reduce the deficit',
    synonyms: 'shortfall, loss, deficiency',
    example: 'Management introduced a new pricing model to offset the quarterly deficit.',
    translation: '경영진은 분기 적자를 상쇄하기 위해 새로운 가격 정책을 도입했습니다.',
    tip: 'shortfall(부족액)과 Part 7 패러프레이징 단골'
  },
  {
    id: 27, day: 2, word: 'audit', ipa: '/ˈɔː.dɪt/', pos: 'n.',
    meaning: '회계 감사; 정밀 검사',
    collocation: 'conduct an internal audit / financial audit',
    synonyms: 'inspection, examination, review',
    example: 'An independent accounting firm was hired to conduct an annual financial audit.',
    translation: '연례 회계 감사를 수행하기 위해 독립 회계법인이 고용되었습니다.',
    tip: '동사(감사하다)와 명사(감사)로 모두 쓰임. auditor(감사관) 함께 암기'
  },
  {
    id: 28, day: 2, word: 'lucrative', ipa: '/ˈluː.krə.tɪv/', pos: 'adj.',
    meaning: '수익성이 좋은, 돈이 되는',
    collocation: 'lucrative market / lucrative contract',
    synonyms: 'profitable, rewarding, gainful',
    example: 'Expanding into renewable energy proved to be a highly lucrative venture.',
    translation: '신재생 에너지 분야로의 확장은 매우 수익성 높은 사업임이 입증되었습니다.',
    tip: 'profitable의 870+ 고급 동의어 — Part 5/6/7 전천후 빈출'
  },
  {
    id: 29, day: 2, word: 'remittance', ipa: '/rɪˈmɪt.əns/', pos: 'n.',
    meaning: '송금(액), 지불금',
    collocation: 'remittance advice / prompt remittance',
    synonyms: 'payment, transfer, settlement',
    example: 'Please include your account number with your remittance to avoid processing delays.',
    translation: '처리 지연을 방지하기 위해 송금 시 계좌번호를 함께 기재해 주십시오.',
    tip: '동사 remit(송금하다) + 명사 remittance(송금) 청구서 지문 필수'
  },
  {
    id: 30, day: 2, word: 'accrue', ipa: '/əˈkruː/', pos: 'v.',
    meaning: '(이자·혜택이) 누적되다, 발생하다',
    collocation: 'accrue interest / accrued vacation days',
    synonyms: 'accumulate, build up, collect',
    example: 'Unpaid balances will accrue interest at a rate of 1.5 percent per month.',
    translation: '미납 잔액에는 월 1.5%의 이자가 누적됩니다.',
    tip: '금융·인사(연차 누적) 지문에서 accumulate의 고급 대체어'
  },
  {
    id: 31, day: 2, word: 'delinquent', ipa: '/dɪˈlɪŋ.kwənt/', pos: 'adj.',
    meaning: '(세금·대금이) 연체된, 미납된',
    collocation: 'delinquent account / delinquent payment',
    synonyms: 'overdue, unpaid, past-due',
    example: 'Accounts that remain delinquent for over 60 days will be suspended.',
    translation: '60일 이상 연체된 계정은 이용이 정지됩니다.',
    tip: 'overdue / past-due와 완벽한 동의어 (870+ 변별 어휘)'
  },
  {
    id: 32, day: 2, word: 'subsidize', ipa: '/ˈsʌb.sɪ.daɪz/', pos: 'v.',
    meaning: '보조금을 지급하다, 재정 지원하다',
    collocation: 'subsidize public transit / government subsidy',
    synonyms: 'fund, finance, sponsor',
    example: 'The employer subsidizes up to 50 percent of monthly commuting passes.',
    translation: '회사는 월 통근 정기권 비용의 최대 50%를 지원합니다.',
    tip: '명사 subsidy(보조금)와 함께 사내 복지/정부 지원 지문 빈출'
  },
  {
    id: 33, day: 2, word: 'forecast', ipa: '/ˈfɔːr.kæst/', pos: 'v.',
    meaning: '(매출·경기를) 예측하다, 전망하다',
    collocation: 'sales forecast / forecast growth',
    synonyms: 'project, predict, anticipate',
    example: 'Analysts forecast a steady rise in consumer spending next quarter.',
    translation: '분석가들은 다음 분기 소비 지출이 꾸준히 증가할 것으로 전망합니다.',
    tip: '과거/과거분사도 forecast(또는 forecasted). projection과 동의어'
  },
  {
    id: 34, day: 2, word: 'depreciate', ipa: '/dɪˈpriː.ʃi.eɪt/', pos: 'v.',
    meaning: '가치가 떨어지다, 감가상각되다',
    collocation: 'depreciate in value / depreciation rate',
    synonyms: 'decline, decrease, lose value',
    example: 'Commercial vehicles tend to depreciate rapidly within the first three years.',
    translation: '상업용 차량은 처음 3년 이내에 가치가 빠르게 하락하는 경향이 있습니다.',
    tip: '반의어 appreciate(가치가 오르다 / 감사하다)와 대비 출제'
  },
  {
    id: 35, day: 2, word: 'overhead', ipa: '/ˈoʊ.vər.hed/', pos: 'n.',
    meaning: '(사업의) 간접비, 경상비, 운영비',
    collocation: 'reduce overhead costs / operational overhead',
    synonyms: 'operating expenses, fixed costs, running costs',
    example: 'Transitioning to remote work allowed the firm to cut overhead costs dramatically.',
    translation: '원격 근무로의 전환 덕분에 회사는 운영비를 대폭 절감할 수 있었습니다.',
    tip: '비즈니스 문맥에서 "머리 위의"가 아니라 "고정 운영비"로 쓰임!'
  },
  {
    id: 36, day: 2, word: 'offset', ipa: '/ˈɔːf.set/', pos: 'v.',
    meaning: '(손실·비용을) 상쇄하다, 보충하다',
    collocation: 'offset the cost / offset losses',
    synonyms: 'counterbalance, compensate for, neutralize',
    example: 'Higher online sales helped offset the decline in brick-and-mortar store traffic.',
    translation: '온라인 매출 증가가 오프라인 매장 방문객 감소를 상쇄하는 데 도움이 되었습니다.',
    tip: '재무 기사에서 손실과 이익을 대조할 때 최빈출 동사 (3단변화 offset-offset-offset)'
  },
  {
    id: 37, day: 2, word: 'procurement', ipa: '/prəˈkjʊr.mənt/', pos: 'n.',
    meaning: '(자재·장비의) 조달, 구매',
    collocation: 'procurement department / procurement process',
    synonyms: 'purchasing, acquisition, sourcing',
    example: 'All capital equipment requests must go through the procurement department.',
    translation: '모든 주요 설비 요청은 구매 조달 부서를 거쳐야 합니다.',
    tip: '동사 procure(조달하다, 확보하다)와 함께 구매팀 지문 필수 어휘'
  },
  {
    id: 38, day: 2, word: 'itemize', ipa: '/ˈaɪ.tə.maɪz/', pos: 'v.',
    meaning: '항목별로 기입하다, 명세화하다',
    collocation: 'itemized receipt / itemized invoice',
    synonyms: 'list, detail, specify',
    example: 'Please attach an itemized receipt for every meal claimed on your expense report.',
    translation: '경비 보고서에 청구하는 모든 식사에 대해 항목별 영수증을 첨부해 주십시오.',
    tip: 'itemized receipt(항목별 영수증)는 출장 정산 지문 단골 표현'
  },
  {
    id: 39, day: 2, word: 'viable', ipa: '/ˈvaɪ.ə.bəl/', pos: 'adj.',
    meaning: '실행 가능한, 사업성 있는',
    collocation: 'financially viable / viable alternative',
    synonyms: 'feasible, workable, practical',
    example: 'The feasibility study concluded that the solar project is financially viable.',
    translation: '타당성 조사 결과 그 태양광 프로젝트는 재정적으로 실행 가능하다고 결론 내려졌습니다.',
    tip: 'feasible(실행 가능한)과 완벽한 동의어 — 제안서 지문 빈출'
  },
  {
    id: 40, day: 2, word: 'solvency', ipa: '/ˈsɒl.vən.si/', pos: 'n.',
    meaning: '지급 능력, 재무 건전성',
    collocation: 'financial solvency / maintain solvency',
    synonyms: 'liquidity, financial stability, creditworthiness',
    example: 'Strict cash-flow management is essential for maintaining long-term solvency.',
    translation: '엄격한 현금 흐름 관리는 장기적인 지급 능력을 유지하는 데 필수적입니다.',
    tip: '형용사 solvent(지급 능력 있는) / insolvent(파산한) 함께 기억'
  },

  // ===================== DAY 3: 인사 · 채용 · 업무 =====================
  {
    id: 41, day: 3, word: 'eligible', ipa: '/ˈel.ɪ.dʒə.bəl/', pos: 'adj.',
    meaning: '자격이 있는, 적격의',
    collocation: 'be eligible for + 명사 / eligible to + 동사',
    synonyms: 'qualified, entitled, suitable',
    example: 'Full-time staff who have worked for one year are eligible for tuition assistance.',
    translation: '1년 이상 근무한 정규직 직원은 학비 지원 대상 자격이 주어집니다.',
    tip: 'eligible for(명사) vs. eligible to(동사원형) Part 5 초고빈출'
  },
  {
    id: 42, day: 3, word: 'proficient', ipa: '/prəˈfɪʃ.ənt/', pos: 'adj.',
    meaning: '능숙한, 숙달된',
    collocation: 'proficient in + 언어/기술',
    synonyms: 'skilled, adept, competent',
    example: 'Candidates must be proficient in statistical modeling and data visualization tools.',
    translation: '지원자는 통계 모델링과 데이터 시각화 도구에 능숙해야 합니다.',
    tip: '전치사 in과 짝지어 출제! 명사형 proficiency(능숙도)도 빈출'
  },
  {
    id: 43, day: 3, word: 'credentials', ipa: '/krɪˈden.ʃəlz/', pos: 'n.',
    meaning: '자격(증), 경력, 신임장',
    collocation: 'academic credentials / verify credentials',
    synonyms: 'qualifications, certifications, background',
    example: 'Human Resources will verify the academic and professional credentials of all finalists.',
    translation: '인사팀은 모든 최종 후보자의 학력 및 직무 자격을 검증할 것입니다.',
    tip: '보통 복수형 credentials로 사용되며 qualifications의 패러프레이징 단골'
  },
  {
    id: 44, day: 3, word: 'delegate', ipa: '/ˈdel.ɪ.ɡeɪt/', pos: 'v.',
    meaning: '(업무·권한을) 위임하다; n. 대표자',
    collocation: 'delegate tasks to / conference delegate',
    synonyms: 'assign, entrust, hand over',
    example: 'Effective leaders know how to delegate routine tasks to capable team members.',
    translation: '유능한 리더는 일상적인 업무를 역량 있는 팀원에게 위임하는 법을 압니다.',
    tip: '동사(위임하다)와 명사(회의 대표자, representative) 두 뜻 모두 빈출'
  },
  {
    id: 45, day: 3, word: 'appraisal', ipa: '/əˈpreɪ.zəl/', pos: 'n.',
    meaning: '(성과·가치의) 평가, 감정',
    collocation: 'performance appraisal / annual appraisal',
    synonyms: 'evaluation, assessment, review',
    example: 'Annual performance appraisals will be conducted throughout the month of November.',
    translation: '연례 성과 평가는 11월 한 달 동안 진행될 예정입니다.',
    tip: '인사 평가(performance review)의 고급 동의어! 부동산 감정평가 뜻도 출제'
  },
  {
    id: 46, day: 3, word: 'probationary', ipa: '/prəˈbeɪ.ʃən.er.i/', pos: 'adj.',
    meaning: '수습 기간의, 견습의',
    collocation: 'probationary period / probationary employee',
    synonyms: 'trial, provisional, introductory',
    example: 'Newly hired associates complete a 90-day probationary period before receiving full benefits.',
    translation: '신규 채용 직원은 전체 복리후생을 받기 전에 90일의 수습 기간을 마칩니다.',
    tip: 'probationary period(수습 기간) = trial period'
  },
  {
    id: 47, day: 3, word: 'commensurate', ipa: '/kəˈmen.ʃər.ət/', pos: 'adj.',
    meaning: '(급여 등이 경력에) 상응하는, 비례하는',
    collocation: 'salary commensurate with experience',
    synonyms: 'proportionate, corresponding, equivalent',
    example: 'We offer a competitive salary commensurate with qualifications and experience.',
    translation: '당사는 자격과 경력에 상응하는 경쟁력 있는 연봉을 제공합니다.',
    tip: '채용 공고에서 전치사 with와 100% 짝지어 출제되는 870+ 대표 어휘'
  },
  {
    id: 48, day: 3, word: 'absenteeism', ipa: '/ˌæb.sənˈtiː.ɪ.zəm/', pos: 'n.',
    meaning: '상습 결근, 무단결석',
    collocation: 'reduce absenteeism / high rate of absenteeism',
    synonyms: 'non-attendance, truancy, absence',
    example: 'Flexible scheduling policies significantly reduced employee absenteeism.',
    translation: '유연 근무제 도입으로 직원들의 결근율이 크게 감소했습니다.',
    tip: 'turnover(이직률)와 함께 HR 기사/보고서 지문 핵심 어휘'
  },
  {
    id: 49, day: 3, word: 'turnover', ipa: '/ˈtɜːrn.oʊ.vər/', pos: 'n.',
    meaning: '이직률; (재고·매출의) 회전율, 총매출',
    collocation: 'staff turnover / high turnover rate',
    synonyms: 'attrition, churn, revenue (UK)',
    example: 'Investing in mentorship programs has helped lower staff turnover across all branches.',
    translation: '멘토링 프로그램에 투자한 결과 전 지점의 직원 이직률이 낮아졌습니다.',
    tip: '미국식은 이직률, 영국식 토익 지문에서는 총매출(revenue)로도 쓰임!'
  },
  {
    id: 50, day: 3, word: 'interim', ipa: '/ˈɪn.tər.ɪm/', pos: 'adj.',
    meaning: '임시의, 과도기의; n. 중간 기간',
    collocation: 'interim director / in the interim',
    synonyms: 'temporary, acting, provisional',
    example: 'Ms. Park will serve as interim director until a permanent replacement is appointed.',
    translation: '박 이사는 정식 후임자가 임명될 때까지 임시 본부장직을 수행할 것입니다.',
    tip: 'in the interim(= in the meantime, 그동안에) 표현도 Part 6 빈출'
  },
  {
    id: 51, day: 3, word: 'commend', ipa: '/kəˈmend/', pos: 'v.',
    meaning: '칭찬하다, 치하하다',
    collocation: 'commend A for B / commendable effort',
    synonyms: 'praise, applaud, recognize',
    example: 'The CEO commended the IT staff for restoring the servers with minimal downtime.',
    translation: 'CEO는 최소한의 중단 시간으로 서버를 복구한 IT 직원들을 치하했습니다.',
    tip: 'recommend(추천하다)와 혼동 주의! commend A for B(A를 B에 대해 칭찬하다)'
  },
  {
    id: 52, day: 3, word: 'mentor', ipa: '/ˈmen.tɔːr/', pos: 'v.',
    meaning: '조언하다, 지도하다; n. 멘토',
    collocation: 'mentor junior staff / mentorship program',
    synonyms: 'guide, coach, advise',
    example: 'Senior engineers are encouraged to mentor interns during the summer fellowship.',
    translation: '선임 엔지니어들은 하계 펠로우십 기간 동안 인턴들을 지도하도록 권장됩니다.',
    tip: '명사뿐 아니라 타동사(지도하다)로 쓰이는 문장 구조 숙지'
  },
  {
    id: 53, day: 3, word: 'unanimously', ipa: '/juːˈnæn.ɪ.məs.li/', pos: 'adv.',
    meaning: '만장일치로',
    collocation: 'unanimously elected / unanimously approved',
    synonyms: 'without dissent, collectively, in agreement',
    example: 'Dr. Rivera was unanimously selected to chair the ethics subcommittee.',
    translation: '리베라 박사는 윤리 소위원회 위원장으로 만장일치 선출되었습니다.',
    tip: '과거분사(elected/approved/selected)를 수식하는 Part 5 부사 단골'
  },
  {
    id: 54, day: 3, word: 'liaison', ipa: '/liˈeɪ.zɒn/', pos: 'n.',
    meaning: '연락 담당자, 가교 역할; 연락',
    collocation: 'act as a liaison between A and B',
    synonyms: 'intermediary, contact, coordinator',
    example: 'She serves as the primary liaison between our overseas suppliers and the warehouse.',
    translation: '그녀는 해외 공급업체와 물류창고 사이의 주 연락 담당자 역할을 합니다.',
    tip: '사람(연락 담당자)으로 쓰이므로 가산명사(a liaison)로 출제!'
  },
  {
    id: 55, day: 3, word: 'incentive', ipa: '/ɪnˈsen.tɪv/', pos: 'n.',
    meaning: '장려금, 성과급, 동기 부여 요인',
    collocation: 'financial incentive / offer an incentive to',
    synonyms: 'bonus, motivation, inducement',
    example: 'The sales division introduced a quarterly incentive plan to boost client retention.',
    translation: '영업본부는 고객 유지율을 높이기 위해 분기별 성과급 제도를 도입했습니다.',
    tip: '직원 동기부여 및 고객 프로모션 지문 양쪽에서 자주 등장'
  },
  {
    id: 56, day: 3, word: 'payroll', ipa: '/ˈpeɪ.roʊl/', pos: 'n.',
    meaning: '급여 명부, 총 급여 지급액',
    collocation: 'on the payroll / payroll processing',
    synonyms: 'wages, compensation list, salary roll',
    example: 'Any changes to direct deposit details must be submitted to payroll by Friday.',
    translation: '급여 계좌 이체 정보 변경 사항은 금요일까지 급여 담당팀에 제출해야 합니다.',
    tip: 'payroll department(급여팀), be on the payroll(고용되어 있다)'
  },
  {
    id: 57, day: 3, word: 'tenure', ipa: '/ˈten.jʊr/', pos: 'n.',
    meaning: '재임 기간, 근속 기간; 종신 재직권',
    collocation: 'during one’s tenure as / long tenure',
    synonyms: 'term, incumbency, service period',
    example: 'During his ten-year tenure as director, annual exports more than doubled.',
    translation: '그가 이사로 재임한 10년 동안 연간 수출액은 두 배 이상 증가했습니다.',
    tip: '인물 소개/퇴임식 연설(Part 4, Part 7)에서 초고빈출'
  },
  {
    id: 58, day: 3, word: 'streamline', ipa: '/ˈstriːm.laɪn/', pos: 'v.',
    meaning: '(업무·절차를) 간소화하다, 효율화하다',
    collocation: 'streamline operations / streamline the workflow',
    synonyms: 'simplify, optimize, modernize',
    example: 'The new cloud software was adopted to streamline our onboarding workflow.',
    translation: '신규 입사자 온보딩 절차를 간소화하기 위해 새 클라우드 소프트웨어가 도입되었습니다.',
    tip: '토익이 가장 사랑하는 비즈니스 동사 중 하나 (make more efficient 패러프레이징)'
  },
  {
    id: 59, day: 3, word: 'vacancy', ipa: '/ˈveɪ.kən.si/', pos: 'n.',
    meaning: '결원, 공석; 빈 방',
    collocation: 'fill a vacancy / job vacancy',
    synonyms: 'opening, position, unoccupied room',
    example: 'Internal candidates will be considered first to fill the managerial vacancy.',
    translation: '관리직 공석을 채우기 위해 내부 지원자들이 우선적으로 검토될 것입니다.',
    tip: 'fill a vacancy(공석을 채우다) = fill an opening'
  },
  {
    id: 60, day: 3, word: 'conscientious', ipa: '/ˌkɒn.ʃiˈen.ʃəs/', pos: 'adj.',
    meaning: '성실한, 양심적인, 꼼꼼한',
    collocation: 'conscientious worker / conscientious attention',
    synonyms: 'diligent, thorough, meticulous',
    example: 'Known for being a conscientious editor, he rarely misses even minor typos.',
    translation: '꼼꼼한 편집자로 알려진 그는 사소한 오타조차 거의 놓치지 않습니다.',
    tip: 'conscious(의식하는)와 철자 혼동 함정으로 Part 5 빈출!'
  },

  // ===================== DAY 4: 마케팅 · 영업 · 고객 =====================
  {
    id: 61, day: 4, word: 'demographic', ipa: '/ˌdem.əˈɡræf.ɪk/', pos: 'n.',
    meaning: '인구 통계학적 집단, 특정 고객층; adj. 인구 통계의',
    collocation: 'target demographic / demographic data',
    synonyms: 'audience segment, consumer group, population group',
    example: 'The campaign was redesigned to appeal to a younger urban demographic.',
    translation: '그 캠페인은 젊은 도심 고객층에게 어필하도록 재설계되었습니다.',
    tip: 'target demographic(목표 고객층) = target audience/market'
  },
  {
    id: 62, day: 4, word: 'endorse', ipa: '/ɪnˈdɔːrs/', pos: 'v.',
    meaning: '(제품을) 홍보·보증하다, 공개 지지하다',
    collocation: 'celebrity endorsement / endorse a product',
    synonyms: 'promote, back, support',
    example: 'Several Olympic athletes have signed contracts to endorse our running shoes.',
    translation: '여러 올림픽 선수들이 당사 러닝화를 홍보하는 계약을 체결했습니다.',
    tip: '명사 endorsement(홍보, 지지)와 함께 마케팅 기사 빈출'
  },
  {
    id: 63, day: 4, word: 'patronage', ipa: '/ˈpæt.rə.nɪdʒ/', pos: 'n.',
    meaning: '(고객의) 애용, 단골 이용; 후원',
    collocation: 'thank you for your continued patronage',
    synonyms: 'loyalty, business, custom',
    example: 'We sincerely appreciate your loyal patronage over the past two decades.',
    translation: '지난 20년간 변함없이 애용해 주신 데 진심으로 감사드립니다.',
    tip: 'patron(단골 고객/후원자) + patronage(애용) 고객 감사 메일 단골'
  },
  {
    id: 64, day: 4, word: 'outperform', ipa: '/ˌaʊt.pərˈfɔːrm/', pos: 'v.',
    meaning: '~보다 뛰어난 성과를 내다, 능가하다',
    collocation: 'outperform competitors / outperform expectations',
    synonyms: 'surpass, exceed, outdo',
    example: 'Our flagship tablet outperformed competing models in independent battery tests.',
    translation: '당사의 주력 태블릿은 독립 배터리 테스트에서 경쟁 모델들을 능가했습니다.',
    tip: 'surpass / exceed와 동의어로 제품 리뷰·실적 기사 단골'
  },
  {
    id: 65, day: 4, word: 'cater to', ipa: '/ˈkeɪ.tər tuː/', pos: 'phr.',
    meaning: '(특정 고객층의) 요구에 맞추다, 응하다',
    collocation: 'cater to diverse tastes / cater to business travelers',
    synonyms: 'serve, accommodate, tailor to',
    example: 'The boutique hotel specifically caters to eco-conscious international travelers.',
    translation: '그 부티크 호텔은 친환경을 중시하는 해외 여행객들의 요구에 특화되어 있습니다.',
    tip: 'cater(음식을 제공하다) 외에 "cater to + 고객층" 뜻이 870+ 핵심'
  },
  {
    id: 66, day: 4, word: 'retain', ipa: '/rɪˈteɪn/', pos: 'v.',
    meaning: '(고객·직원·영수증을) 유지하다, 보관하다',
    collocation: 'retain customers / customer retention',
    synonyms: 'keep, preserve, hold onto',
    example: 'Offering personalized support is the most cost-effective way to retain loyal clients.',
    translation: '맞춤형 지원을 제공하는 것이 충성 고객을 유지하는 가장 비용 효율적인 방법입니다.',
    tip: '명사 retention(유지, 보유)과 함께 CRM 지문 필수'
  },
  {
    id: 67, day: 4, word: 'tailor', ipa: '/ˈteɪ.lər/', pos: 'v.',
    meaning: '(특정 목적·고객에) 맞추다, 조정하다',
    collocation: 'be tailored to / tailor-made',
    synonyms: 'customize, adapt, adjust',
    example: 'Each consulting package is carefully tailored to the client’s operational scale.',
    translation: '각 컨설팅 패키지는 고객사의 운영 규모에 맞춰 세심하게 맞춤 제작됩니다.',
    tip: 'tailor A to B (A를 B에 맞추다) = customize A for B'
  },
  {
    id: 68, day: 4, word: 'lucid', ipa: '/ˈluː.sɪd/', pos: 'adj.',
    meaning: '(설명·발표가) 명쾌한, 이해하기 쉬운',
    collocation: 'lucid explanation / lucid presentation',
    synonyms: 'clear, articulate, coherent',
    example: 'Reviewers praised the brochure for its lucid overview of complex insurance terms.',
    translation: '평론가들은 복잡한 보험 약관을 명쾌하게 정리한 그 브로슈어를 호평했습니다.',
    tip: 'Part 7 리뷰 지문에서 clear/easy to understand의 고급 어휘'
  },
  {
    id: 69, day: 4, word: 'inquire', ipa: '/ɪnˈkwaɪər/', pos: 'v.',
    meaning: '문의하다, 알아보다',
    collocation: 'inquire about / inquire into',
    synonyms: 'ask, check, investigate',
    example: 'I am writing to inquire about bulk pricing for your ergonomic office chairs.',
    translation: '귀사의 인체공학적 사무용 의자 대량 구매 가격에 대해 문의드리고자 연락했습니다.',
    tip: '자동사이므로 바로 목적어 불가! 반드시 inquire about/into 사용'
  },
  {
    id: 70, day: 4, word: 'complimentary', ipa: '/ˌkɒm.plɪˈmen.tər.i/', pos: 'adj.',
    meaning: '무료의, 증정용의; 칭찬하는',
    collocation: 'complimentary breakfast / complimentary shuttle',
    synonyms: 'free of charge, gratis, at no cost',
    example: 'All registered attendees will receive a complimentary copy of the market report.',
    translation: '등록된 모든 참석자는 시장 보고서 무료 사본을 받게 됩니다.',
    tip: 'complementary(상호 보완적인)와 철자 1글자(i vs e) 차이 함정 단골!'
  },
  {
    id: 71, day: 4, word: 'complementary', ipa: '/ˌkɒm.plɪˈmen.tər.i/', pos: 'adj.',
    meaning: '상호 보완적인, 보충하는',
    collocation: 'complementary skills / complementary products',
    synonyms: 'matching, supplementary, compatible',
    example: 'The two software suites offer complementary features that work seamlessly together.',
    translation: '두 소프트웨어 제품군은 매끄럽게 연동되는 상호 보완적인 기능을 제공합니다.',
    tip: 'complete(완전하게 하다)에서 유래 → e가 들어가면 "보완적인"으로 암기!'
  },
  {
    id: 72, day: 4, word: 'prestige', ipa: '/presˈtiːʒ/', pos: 'n.',
    meaning: '명성, 위신, 품격',
    collocation: 'prestigious award / brand prestige',
    synonyms: 'reputation, stature, distinction',
    example: 'Winning the international design award elevated the brand’s global prestige.',
    translation: '국제 디자인 어워드 수상은 브랜드의 글로벌 위상을 높였습니다.',
    tip: '형용사 prestigious(명망 있는)는 시상식/학회 지문 최빈출'
  },
  {
    id: 73, day: 4, word: 'surge', ipa: '/sɜːrdʒ/', pos: 'n.',
    meaning: '급증, 쇄도; v. 급등하다',
    collocation: 'a surge in demand / sales surged by',
    synonyms: 'spike, sharp increase, jump',
    example: 'The retailer experienced an unexpected surge in online orders during the holiday weekend.',
    translation: '그 소매업체는 연휴 주말 동안 온라인 주문이 예상치 못하게 급증하는 현상을 겪었습니다.',
    tip: 'Part 7 그래프/도표 연계 문제에서 급증 추세 표현 단골'
  },
  {
    id: 74, day: 4, word: 'entice', ipa: '/ɪnˈtaɪs/', pos: 'v.',
    meaning: '(고객을) 유인하다, 마음을 끌다',
    collocation: 'entice customers to + V / enticing offer',
    synonyms: 'attract, lure, tempt',
    example: 'Free same-day delivery was introduced to entice first-time shoppers.',
    translation: '신규 구매자들의 마음을 끌기 위해 무료 당일 배송이 도입되었습니다.',
    tip: 'attract의 870+ 고급 동의어 (entice A to V 구조)'
  },
  {
    id: 75, day: 4, word: 'prospective', ipa: '/prəˈspek.tɪv/', pos: 'adj.',
    meaning: '장래의, 유망한, 잠재적인',
    collocation: 'prospective clients / prospective buyers',
    synonyms: 'potential, future, likely',
    example: 'Sales representatives prepared customized demos for prospective enterprise clients.',
    translation: '영업 담당자들은 잠재 기업 고객을 위해 맞춤형 데모를 준비했습니다.',
    tip: 'perspective(관점, 명사)와 혼동 어휘로 Part 5 단골 출제!'
  },
  {
    id: 76, day: 4, word: 'merchandise', ipa: '/ˈmɜːr.tʃən.daɪs/', pos: 'n.',
    meaning: '(집합적) 상품, 물품 (불가산)',
    collocation: 'defective merchandise / return merchandise',
    synonyms: 'goods, products, stock',
    example: 'Unopened merchandise may be exchanged for store credit within 30 days.',
    translation: '미개봉 상품은 30일 이내에 매장 크레딧으로 교환할 수 있습니다.',
    tip: '대표적인 불가산 명사! a merchandise / merchandises 불가 (문법 함정)'
  },
  {
    id: 77, day: 4, word: 'voucher', ipa: '/ˈvaʊ.tʃər/', pos: 'n.',
    meaning: '상품권, 할인권, 교환권',
    collocation: 'redeem a voucher / gift voucher',
    synonyms: 'coupon, certificate, credit',
    example: 'Passengers affected by the cancellation received a meal voucher and hotel stay.',
    translation: '결항으로 영향을 받은 승객들은 식사 교환권과 호텔 숙박을 제공받았습니다.',
    tip: 'redeem(교환하다/사용하다)과 짝지어 출제되는 핵심 명사'
  },
  {
    id: 78, day: 4, word: 'redeem', ipa: '/rɪˈdiːm/', pos: 'v.',
    meaning: '(쿠폰·포인트를) 상품으로 교환하다, 사용하다',
    collocation: 'redeem points / redeem a coupon',
    synonyms: 'exchange, cash in, claim',
    example: 'Loyalty points can be redeemed for discounts on future flights or upgrades.',
    translation: '마일리지 포인트는 향후 항공권 할인이나 좌석 승급으로 교환할 수 있습니다.',
    tip: '쿠폰/포인트 안내문(Part 7)에서 "use a coupon"의 패러프레이징 정답'
  },
  {
    id: 79, day: 4, word: 'saturate', ipa: '/ˈsætʃ.ə.reɪt/', pos: 'v.',
    meaning: '(시장을) 포화시키다, 가득 채우다',
    collocation: 'saturated market / market saturation',
    synonyms: 'flood, overcrowd, fill completely',
    example: 'Because the domestic smartphone market is saturated, the firm is targeting emerging economies.',
    translation: '국내 스마트폰 시장이 포화 상태이기 때문에 회사는 신흥 시장을 공략하고 있습니다.',
    tip: 'saturated market(포화 시장) 경제 기사 지문 빈출'
  },
  {
    id: 80, day: 4, word: 'brand loyalty', ipa: '/brænd ˈlɔɪ.əl.ti/', pos: 'phr.',
    meaning: '브랜드 충성도',
    collocation: 'foster brand loyalty / build brand loyalty',
    synonyms: 'customer devotion, repeat patronage',
    example: 'Consistent product quality is the strongest driver of long-term brand loyalty.',
    translation: '일관된 제품 품질은 장기적인 브랜드 충성도를 이끄는 가장 강력한 원동력입니다.',
    tip: 'foster / cultivate(육성하다) 동사와 함께 마케팅 지문 단골'
  },

  // ===================== DAY 5: 물류 · 생산 · 시설 =====================
  {
    id: 81, day: 5, word: 'expedite', ipa: '/ˈek.spə.daɪt/', pos: 'v.',
    meaning: '(배송·절차를) 신속히 처리하다, 앞당기다',
    collocation: 'expedited shipping / expedite the process',
    synonyms: 'accelerate, speed up, rush',
    example: 'Customers can select expedited shipping at checkout for next-day delivery.',
    translation: '고객은 익일 배송을 위해 결제 시 신속 배송을 선택할 수 있습니다.',
    tip: 'expedited shipping(신속 배송) = express/rush delivery'
  },
  {
    id: 82, day: 5, word: 'inventory', ipa: '/ˈɪn.vən.tɔːr.i/', pos: 'n.',
    meaning: '재고, 물품 목록',
    collocation: 'take inventory / inventory management',
    synonyms: 'stock, supply, reserve',
    example: 'The warehouse will close early on Thursday so staff can conduct a quarterly inventory.',
    translation: '직원들이 분기별 재고 조사를 진행할 수 있도록 창고는 목요일에 조기 마감합니다.',
    tip: 'in stock / out of stock과 함께 물류 지문 필수 어휘'
  },
  {
    id: 83, day: 5, word: 'consignment', ipa: '/kənˈsaɪn.mənt/', pos: 'n.',
    meaning: '탁송 화물, 위탁 판매',
    collocation: 'a consignment of goods / on consignment',
    synonyms: 'shipment, delivery, batch',
    example: 'The latest consignment of raw materials cleared customs ahead of schedule.',
    translation: '최신 원자재 탁송 화물이 예정보다 일찍 세관을 통과했습니다.',
    tip: 'shipment의 870+ 고급 동의어 (해외 무역·통관 지문 빈출)'
  },
  {
    id: 84, day: 5, word: 'customs', ipa: '/ˈkʌs.təmz/', pos: 'n.',
    meaning: '세관; 관세',
    collocation: 'clear customs / customs clearance / customs duty',
    synonyms: 'border inspection, import tariff',
    example: 'International parcels may be delayed slightly due to routine customs inspections.',
    translation: '국제 소포는 정기 세관 검사로 인해 다소 지연될 수 있습니다.',
    tip: '반드시 복수형 customs로 써야 "세관"! custom(관습)과 구분'
  },
  {
    id: 85, day: 5, word: 'renovate', ipa: '/ˈren.ə.veɪt/', pos: 'v.',
    meaning: '(건물·시설을) 개조하다, 보수하다',
    collocation: 'undergo renovation / newly renovated lobby',
    synonyms: 'refurbish, remodel, restore',
    example: 'The east wing of the museum is closed while contractors renovate the galleries.',
    translation: '시공업체가 전시실을 보수하는 동안 박물관 동관은 폐쇄됩니다.',
    tip: 'refurbish(재정비하다)와 Part 7 패러프레이징 완벽 짝꿍'
  },
  {
    id: 86, day: 5, word: 'refurbish', ipa: '/ˌriːˈfɜːr.bɪʃ/', pos: 'v.',
    meaning: '(건물·기기를) 새로 단장하다, 재생하다',
    collocation: 'refurbished electronics / refurbish the interior',
    synonyms: 'renovate, restore, recondition',
    example: 'All guest rooms on the fifth floor were recently refurbished with modern furnishings.',
    translation: '5층의 모든 객실은 최근 현대적인 가구로 새롭게 단장되었습니다.',
    tip: '전자제품 지문에서는 refurbished(리퍼비시/재생품)로도 빈출'
  },
  {
    id: 87, day: 5, word: 'malfunction', ipa: '/ˌmælˈfʌŋk.ʃən/', pos: 'n.',
    meaning: '오작동, 고장; v. 고장 나다',
    collocation: 'equipment malfunction / mechanical malfunction',
    synonyms: 'failure, breakdown, defect',
    example: 'Production was briefly halted due to a sensor malfunction on assembly line two.',
    translation: '2번 조립 라인의 센서 오작동으로 인해 생산이 잠시 중단되었습니다.',
    tip: '장비 고장 공지 및 수리 요청 이메일 지문 최빈출'
  },
  {
    id: 88, day: 5, word: 'outage', ipa: '/ˈaʊ.tɪdʒ/', pos: 'n.',
    meaning: '정전, (서비스·통신의) 중단',
    collocation: 'power outage / service outage',
    synonyms: 'blackout, disruption, interruption',
    example: 'Backup generators kept critical hospital systems running throughout the power outage.',
    translation: '정전 기간 내내 비상 발전기가 병원의 핵심 시스템을 가동시켰습니다.',
    tip: 'power outage(정전), network outage(네트워크 장애) 필수 연어'
  },
  {
    id: 89, day: 5, word: 'perishable', ipa: '/ˈper.ɪ.ʃə.bəl/', pos: 'adj.',
    meaning: '부패하기 쉬운, 상하기 쉬운',
    collocation: 'perishable goods / perishable items',
    synonyms: 'spoilable, fresh, short-lived',
    example: 'Perishable food items must be transported in temperature-controlled containers.',
    translation: '부패하기 쉬운 식품은 온도 조절 컨테이너로 운송되어야 합니다.',
    tip: '식품 물류/배송 규정 지문에서 non-perishable(상하지 않는)과 함께 빈출'
  },
  {
    id: 90, day: 5, word: 'dispatch', ipa: '/dɪˈspætʃ/', pos: 'v.',
    meaning: '(물품·기술자를) 급파하다, 발송하다',
    collocation: 'dispatch a technician / dispatch an order',
    synonyms: 'send out, ship, deploy',
    example: 'A certified technician will be dispatched to your office before noon tomorrow.',
    translation: '내일 정오 전에 공인 기술자가 귀사 사무실로 파견될 예정입니다.',
    tip: '기술자 파견(send a technician)과 화물 발송(ship goods) 양쪽 다 출제'
  },
  {
    id: 91, day: 5, word: 'premises', ipa: '/ˈprem.ɪ.sɪz/', pos: 'n.',
    meaning: '(건물과 부지를 포함한) 구내, 영업장',
    collocation: 'on the premises / off the premises',
    synonyms: 'site, facility, grounds',
    example: 'Visitors are asked to wear identification badges at all times while on the premises.',
    translation: '방문객들은 구내에 머무는 동안 항상 신분증 패찰을 착용해 주시기 바랍니다.',
    tip: '반드시 복수형 premises! on the premises(구내에서) 전치사 on 주의'
  },
  {
    id: 92, day: 5, word: 'adjacent', ipa: '/əˈdʒeɪ.sənt/', pos: 'adj.',
    meaning: '인접한, 바로 옆의',
    collocation: 'adjacent to + 장소',
    synonyms: 'next to, bordering, adjoining',
    example: 'Complimentary parking is available in the garage adjacent to the main entrance.',
    translation: '정문 바로 옆 주차장에서 무료 주차가 가능합니다.',
    tip: 'adjacent to (= next to) Part 1, 4, 7 지도/위치 문제 초고빈출'
  },
  {
    id: 93, day: 5, word: 'stringent', ipa: '/ˈstrɪn.dʒənt/', pos: 'adj.',
    meaning: '(규정·품질 기준이) 엄격한, 철저한',
    collocation: 'stringent quality control / stringent standards',
    synonyms: 'strict, rigorous, demanding',
    example: 'Every medical device undergoes stringent testing before leaving the factory.',
    translation: '모든 의료 기기는 공장을 떠나기 전 엄격한 검사를 거칩니다.',
    tip: 'strict의 870+ 대표 고급 동의어 (quality/safety standards 수식)'
  },
  {
    id: 94, day: 5, word: 'durable', ipa: '/ˈdʊr.ə.bəl/', pos: 'adj.',
    meaning: '내구성이 있는, 튼튼한',
    collocation: 'durable materials / highly durable',
    synonyms: 'sturdy, long-lasting, resilient',
    example: 'The outdoor furniture is crafted from durable, weather-resistant aluminum.',
    translation: '그 야외 가구는 내구성이 뛰어나고 내후성이 있는 알루미늄으로 제작되었습니다.',
    tip: '명사 durability(내구성)와 함께 제품 광고/사양서 지문 단골'
  },
  {
    id: 95, day: 5, word: 'obsolete', ipa: '/ˌɒb.səˈliːt/', pos: 'adj.',
    meaning: '구식의, 더 이상 쓰이지 않는',
    collocation: 'become obsolete / obsolete equipment',
    synonyms: 'outdated, antiquated, superseded',
    example: 'The upgrade replaces obsolete servers with energy-efficient cloud infrastructure.',
    translation: '이번 업그레이드는 구식 서버를 에너지 효율적인 클라우드 인프라로 교체합니다.',
    tip: 'outdated의 고급 패러프레이징 (IT·설비 교체 지문 빈출)'
  },
  {
    id: 96, day: 5, word: 'halt', ipa: '/hɔːlt/', pos: 'v.',
    meaning: '(생산·운행을) 중단시키다, 멈추다; n. 중단',
    collocation: 'come to a halt / halt production',
    synonyms: 'suspend, stop, cease',
    example: 'Severe flooding forced the railway operator to halt commuter service temporarily.',
    translation: '극심한 홍수로 인해 철도 운영사는 통근 열차 운행을 일시 중단해야 했습니다.',
    tip: 'suspend(일시 중단하다)와 동의어, 간결한 뉴스 헤드라인 단골'
  },
  {
    id: 97, day: 5, word: 'relocate', ipa: '/ˌriː.loʊˈkeɪt/', pos: 'v.',
    meaning: '(사무실·공장을) 이전하다, 옮기다',
    collocation: 'relocate to + 장소 / relocation allowance',
    synonyms: 'move, transfer, shift',
    example: 'The logistics center will relocate to a larger facility near the harbor in June.',
    translation: '물류 센터는 6월에 항구 인근의 더 큰 시설로 이전할 예정입니다.',
    tip: '자동사(relocate to)와 타동사(relocate the office) 모두 가능'
  },
  {
    id: 98, day: 5, word: 'defective', ipa: '/dɪˈfek.tɪv/', pos: 'adj.',
    meaning: '결함이 있는, 불량의',
    collocation: 'defective item / manufacturing defect',
    synonyms: 'faulty, flawed, damaged',
    example: 'Customers who purchased a defective batch are entitled to a full refund.',
    translation: '결함이 있는 제품을 구매한 고객은 전액 환불받을 권리가 있습니다.',
    tip: 'faulty와 완벽한 동의어! 명사 defect(결함) 함께 암기'
  },
  {
    id: 99, day: 5, word: 'bottleneck', ipa: '/ˈbɒt.əl.nek/', pos: 'n.',
    meaning: '(공정·물류의) 병목 현상, 정체 구간',
    collocation: 'supply chain bottleneck / eliminate bottlenecks',
    synonyms: 'congestion, jam, obstruction',
    example: 'Automating barcode scanning eliminated the primary bottleneck at the packing station.',
    translation: '바코드 스캔을 자동화함으로써 포장 구역의 주요 병목 현상이 해소되었습니다.',
    tip: '공급망(supply chain) 지연 관련 최신 토익 트렌드 어휘'
  },
  {
    id: 100, day: 5, word: 'capacity', ipa: '/kəˈpæs.ə.ti/', pos: 'n.',
    meaning: '수용 인원, 생산 능력; 자격',
    collocation: 'at full capacity / seating capacity',
    synonyms: 'maximum output, volume, capability',
    example: 'The auditorium has a seating capacity of 600 guests for the keynote speech.',
    translation: '그 강당은 기조연설을 위해 600명의 손님을 수용할 수 있는 좌석을 갖추고 있습니다.',
    tip: 'at full capacity(최대 가동률로/만석으로) 표현 필수 암기'
  },

  // ===================== DAY 6: 870+ 고난도 · 패러프레이징 =====================
  {
    id: 101, day: 6, word: 'imperative', ipa: '/ɪmˈper.ə.tɪv/', pos: 'adj.',
    meaning: '반드시 해야 하는, 매우 긴요한',
    collocation: 'it is imperative that + 주어 + (should) 동사원형',
    synonyms: 'essential, crucial, vital',
    example: 'It is imperative that all departments submit their budget proposals by Friday.',
    translation: '모든 부서가 금요일까지 예산안을 제출하는 것이 반드시 필요합니다.',
    tip: '당위성 형용사! that절 안에 동사원형이 오는 문법 문제로도 출제'
  },
  {
    id: 102, day: 6, word: 'corroborate', ipa: '/kəˈrɒb.ə.reɪt/', pos: 'v.',
    meaning: '(주장·사실을) 입증하다, 확증하다',
    collocation: 'corroborate the findings / corroborate a claim',
    synonyms: 'confirm, substantiate, verify',
    example: 'Recent survey results corroborate our earlier assumption about shifting buyer habits.',
    translation: '최근 설문 조사 결과는 변화하는 구매 습관에 대한 이전의 가정을 입증합니다.',
    tip: 'confirm/verify의 최상위 900+ 변별 동사'
  },
  {
    id: 103, day: 6, word: 'mitigate', ipa: '/ˈmɪt.ɪ.ɡeɪt/', pos: 'v.',
    meaning: '(위험·피해를) 완화하다, 경감하다',
    collocation: 'mitigate risks / mitigate the impact of',
    synonyms: 'alleviate, reduce, lessen',
    example: 'Diversifying our supplier network will help mitigate potential supply disruptions.',
    translation: '공급업체 네트워크를 다각화하면 잠재적인 공급 차질을 완화하는 데 도움이 됩니다.',
    tip: 'risk / impact / damage를 목적어로 취하는 870+ 필수 동사'
  },
  {
    id: 104, day: 6, word: 'unprecedented', ipa: '/ʌnˈpres.ɪ.den.tɪd/', pos: 'adj.',
    meaning: '전례 없는, 사상 초유의',
    collocation: 'unprecedented demand / unprecedented growth',
    synonyms: 'unparalleled, unmatched, never seen before',
    example: 'The new electric sedan generated unprecedented pre-order demand worldwide.',
    translation: '신형 전기 세단은 전 세계적으로 전례 없는 사전 예약 수요를 이끌어냈습니다.',
    tip: 'Part 7에서 "the highest ever / never happened before"의 패러프레이징'
  },
  {
    id: 105, day: 6, word: 'meticulous', ipa: '/məˈtɪk.jə.ləs/', pos: 'adj.',
    meaning: '세심한, 꼼꼼한, 철두철미한',
    collocation: 'meticulous attention to detail / meticulously planned',
    synonyms: 'thorough, painstaking, precise',
    example: 'Her meticulous record-keeping made the external tax review completely effortless.',
    translation: '그녀의 꼼꼼한 기록 관리 덕분에 외부 세무 조사가 전혀 힘들이지 않고 진행되었습니다.',
    tip: '부사 meticulously(세심하게)와 함께 Part 5 단골 정답'
  },
  {
    id: 106, day: 6, word: 'tentative', ipa: '/ˈten.tə.tɪv/', pos: 'adj.',
    meaning: '잠정적인, 임시의, 확정되지 않은',
    collocation: 'tentative schedule / tentative agreement',
    synonyms: 'provisional, preliminary, subject to change',
    example: 'Please review the tentative itinerary and let me know if any times conflict.',
    translation: '잠정 일정을 검토해 보시고 겹치는 시간이 있으면 알려 주십시오.',
    tip: 'Part 7에서 "may change / not yet finalized"를 tentative로 패러프레이징!'
  },
  {
    id: 107, day: 6, word: 'pertinent', ipa: '/ˈpɜːr.tɪ.nənt/', pos: 'adj.',
    meaning: '(주제·사안에) 관련된, 적절한',
    collocation: 'pertinent to / pertinent information',
    synonyms: 'relevant, applicable, related',
    example: 'Please attach only documents that are pertinent to your insurance claim.',
    translation: '보험 청구와 관련된 서류만 첨부해 주시기 바랍니다.',
    tip: 'relevant to의 고급 동의어! 전치사 to와 짝지어 출제'
  },
  {
    id: 108, day: 6, word: 'ramification', ipa: '/ˌræm.ɪ.fɪˈkeɪ.ʃən/', pos: 'n.',
    meaning: '(결정의) 파급 효과, 예상치 못한 결과',
    collocation: 'financial ramifications / legal ramifications',
    synonyms: 'consequence, implication, repercussion',
    example: 'Executives carefully evaluated the long-term ramifications of the tariff hike.',
    translation: '경영진은 관세 인상의 장기적인 파급 효과를 신중하게 평가했습니다.',
    tip: '대부분 복수형 ramifications로 쓰이며 consequences의 고급 동의어'
  },
  {
    id: 109, day: 6, word: 'disseminate', ipa: '/dɪˈsem.ɪ.neɪt/', pos: 'v.',
    meaning: '(정보·자료를) 널리 퍼뜨리다, 배포하다',
    collocation: 'disseminate information / disseminate guidelines',
    synonyms: 'distribute, circulate, spread',
    example: 'The communications team will disseminate the updated policy via the intranet.',
    translation: '홍보팀은 사내 인트라넷을 통해 개정된 정책을 배포할 예정입니다.',
    tip: 'distribute / circulate(배포하다)의 870+ 고급 어휘'
  },
  {
    id: 110, day: 6, word: 'scrutinize', ipa: '/ˈskruː.tɪ.naɪz/', pos: 'v.',
    meaning: '면밀히 조사하다, 꼼꼼히 살피다',
    collocation: 'scrutinize a proposal / under close scrutiny',
    synonyms: 'examine closely, inspect, analyze',
    example: 'Auditors will scrutinize every expense exceeding five hundred dollars.',
    translation: '감사관들은 500달러를 초과하는 모든 지출을 면밀히 검토할 것입니다.',
    tip: '명사 scrutiny(정밀 조사)와 함께 빈출 (under scrutiny)'
  },
  {
    id: 111, day: 6, word: 'feasibility', ipa: '/ˌfiː.zəˈbɪl.ə.ti/', pos: 'n.',
    meaning: '실행 가능성, 타당성',
    collocation: 'feasibility study / assess the feasibility of',
    synonyms: 'viability, practicality, workability',
    example: 'We commissioned a feasibility study before committing funds to the new plant.',
    translation: '신규 공장에 자금을 투입하기 전에 타당성 조사를 의뢰했습니다.',
    tip: 'feasibility study(타당성 조사) 연어 필수 암기'
  },
  {
    id: 112, day: 6, word: 'superfluous', ipa: '/suːˈpɜːr.flu.əs/', pos: 'adj.',
    meaning: '불필요한, 여분의, 과잉의',
    collocation: 'remove superfluous details / superfluous expenses',
    synonyms: 'unnecessary, redundant, excessive',
    example: 'The editor trimmed superfluous paragraphs to make the executive summary punchier.',
    translation: '편집자는 요약 보고서를 더 간결하게 만들기 위해 불필요한 문단을 덜어냈습니다.',
    tip: 'redundant / unnecessary의 고급 동의어 (Part 7 어휘 추론 대비)'
  },
  {
    id: 113, day: 6, word: 'pivotal', ipa: '/ˈpɪv.ə.təl/', pos: 'adj.',
    meaning: '중추적인, 결정적인',
    collocation: 'play a pivotal role in / pivotal moment',
    synonyms: 'crucial, central, decisive',
    example: 'Ms. Cho played a pivotal role in securing the multi-year distribution contract.',
    translation: '조 과장은 다년간의 유통 계약을 따내는 데 중추적인 역할을 했습니다.',
    tip: 'play a pivotal/vital/crucial role in 콜로케이션 단골'
  },
  {
    id: 114, day: 6, word: 'exemplary', ipa: '/ɪɡˈzem.plər.i/', pos: 'adj.',
    meaning: '모범적인, 본보기가 되는, 훌륭한',
    collocation: 'exemplary service / exemplary performance',
    synonyms: 'outstanding, commendable, model',
    example: 'She was nominated for the Employee of the Year award for her exemplary dedication.',
    translation: '그녀는 모범적인 헌신으로 올해의 직원상 후보에 올랐습니다.',
    tip: '추천서/시상식 지문에서 excellent/outstanding의 고급 대체어'
  },
  {
    id: 115, day: 6, word: 'alleviate', ipa: '/əˈliː.vi.eɪt/', pos: 'v.',
    meaning: '(고통·혼잡·부담을) 완화하다, 덜어주다',
    collocation: 'alleviate traffic congestion / alleviate workload',
    synonyms: 'ease, relieve, mitigate',
    example: 'Hiring two temporary assistants helped alleviate the accounting team’s year-end workload.',
    translation: '임시 보조 직원 두 명을 채용한 것이 회계팀의 연말 업무 부담을 덜어주었습니다.',
    tip: 'congestion(혼잡), burden(부담), shortage(부족)와 자주 결합'
  },
  {
    id: 116, day: 6, word: 'notwithstanding', ipa: '/ˌnɒt.wɪθˈstæn.dɪŋ/', pos: 'phr.',
    meaning: '~에도 불구하고 (전치사/부사)',
    collocation: 'notwithstanding the delay / minor setbacks notwithstanding',
    synonyms: 'despite, in spite of, regardless of',
    example: 'Notwithstanding the tight deadline, the architects delivered an award-winning blueprint.',
    translation: '촉박한 마감 기한에도 불구하고 건축가들은 수상 경력에 빛나는 설계도를 완성했습니다.',
    tip: 'despite/in spite of의 격식체 전치사 — 명사 뒤에 후치되기도 함!'
  },
  {
    id: 117, day: 6, word: 'inadvertently', ipa: '/ˌɪn.ədˈvɜːr.tənt.li/', pos: 'adv.',
    meaning: '무심코, 부주의로, 실수로',
    collocation: 'inadvertently omitted / inadvertently sent',
    synonyms: 'accidentally, unintentionally, by mistake',
    example: 'I apologize for inadvertently omitting the attachment from my previous email.',
    translation: '이전 이메일에서 첨부파일을 실수로 누락한 점 사과드립니다.',
    tip: 'Part 5/6 사과 이메일 지문에서 accidentally의 고급 패러프레이징 단골!'
  },
  {
    id: 118, day: 6, word: 'culminate', ipa: '/ˈkʌl.mɪ.neɪt/', pos: 'v.',
    meaning: '(최고조에) 달하다, ~로 막을 내리다',
    collocation: 'culminate in + 결과/행사',
    synonyms: 'conclude with, peak in, result in',
    example: 'The week-long tech summit will culminate in a gala awards ceremony on Friday night.',
    translation: '일주일간의 테크 서밋은 금요일 밤 갈라 시상식으로 막을 내립니다.',
    tip: '자동사! 반드시 전치사 in과 결합 (culminate in)'
  },
  {
    id: 119, day: 6, word: 'bolster', ipa: '/ˈboʊl.stər/', pos: 'v.',
    meaning: '(신뢰·경쟁력·매출을) 강화하다, 북돋우다',
    collocation: 'bolster confidence / bolster market share',
    synonyms: 'strengthen, boost, reinforce',
    example: 'Strategic acquisitions helped bolster the company’s presence in Southeast Asia.',
    translation: '전략적 인수는 동남아시아에서 회사의 입지를 강화하는 데 도움이 되었습니다.',
    tip: 'boost / strengthen의 경제 기사 단골 고급 동사'
  },
  {
    id: 120, day: 6, word: 'conducive', ipa: '/kənˈduː.sɪv/', pos: 'adj.',
    meaning: '~에 도움이 되는, 좋은 환경을 만드는',
    collocation: 'be conducive to + 명사/동명사',
    synonyms: 'favorable to, beneficial to, helpful for',
    example: 'Quiet study pods create an atmosphere conducive to deep concentration.',
    translation: '조용한 스터디 부스는 깊은 집중에 도움이 되는 분위기를 조성합니다.',
    tip: 'be conducive to + 명사(전치사 to 주의!) — 870+ 대표 문법+어휘 문제'
  }
];
