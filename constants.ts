import { Chapter } from './types';

export const WELCOME_CHAPTER_ID = 'welcome';

export const CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    title: '1. 용접 야금학 개론',
    description: '융해 용접 공정의 개요와 야금학적 의미.',
    section: 'fundamentals'
  },
  {
    id: 'heat-flow',
    title: '2. 용접 열 흐름',
    description: '열원, 열 사이클, 그리고 미세 조직에 영향을 미치는 냉각 속도.',
    section: 'fundamentals'
  },
  {
    id: 'chemical-reactions',
    title: '3. 용접 화학 반응',
    description: '가스-금속 및 슬래그-금속 반응, 보호 가스 및 오염.',
    section: 'process'
  },
  {
    id: 'fluid-flow',
    title: '4. 유체 유동 및 금속 증발',
    description: '마랑고니 대류, 부력, 그리고 휘발성 원소의 손실.',
    section: 'process'
  },
  {
    id: 'residual-stress',
    title: '5. 잔류 응력 및 변형',
    description: '응력 형성 메커니즘, 결과 및 완화 기술.',
    section: 'process'
  },
  {
    id: 'solidification',
    title: '6. 용융부: 응고',
    description: '결정립 구조, 편석 및 응고 역학.',
    section: 'microstructure'
  },
  {
    id: 'phase-transformations',
    title: '7. 용융부: 상변태',
    description: '응고 후 냉각, 동소 변태 및 석출.',
    section: 'microstructure'
  },
  {
    id: 'haz',
    title: '8. 열영향부(HAZ)',
    description: '모재의 재결정, 결정립 성장 및 부분 용융.',
    section: 'microstructure'
  },
  {
    id: 'cracking',
    title: '9. 용접 결함 및 균열',
    description: '응고 균열, 수소 균열, 액화 균열 및 라멜라 티어링.',
    section: 'defects'
  },
  {
    id: 'stainless-steels',
    title: '10. 스테인리스강의 용접',
    description: '오스테나이트, 페라이트, 마르텐사이트 및 듀플렉스강의 특수 야금학.',
    section: 'defects'
  },
  {
    id: 'aluminum-alloys',
    title: '11. 알루미늄 합금의 용접',
    description: '산화막 문제, 기공 및 석출 경화 거동.',
    section: 'defects'
  }
];