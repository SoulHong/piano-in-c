import type { Block } from './types'

// 원서 "C Jazz Piano"의 20개 챕터 개념을 한국어로 요약·재구성한 학습 커리큘럼.
// 모든 예제는 C 메이저/A 마이너 랩 안에서 진행된다.

export const CURRICULUM: Block[] = [
  // ─────────────────────────────────────────────────────────────
  {
    id: 'block1',
    number: 1,
    title: '언블로킹 철학 (마인드셋과 도구)',
    chapters: [
      {
        id: 'ch1',
        number: 1,
        title: '12개 조성의 마비',
        tagline: '왜 모든 키를 동시에 공부하면 멈추게 되는가',
        steps: [
          {
            id: 'ch1-s1',
            title: '인지 리셋(Cognitive Reset)이라는 적',
            body: [
              '재즈를 배우다 멈추는 가장 큰 이유는 재능 부족이 아니라 인지 과부하입니다. 화성의 논리(어떤 음이 3음이고 7음인지)와 건반의 지리(어떤 키에서 어떤 음이 플랫인지)를 동시에 처리하려다 보면, 지리가 논리를 잡아먹습니다.',
              'C 메이저에서 잘 이해하던 II-V-I도 Ab 메이저로 조만 바뀌면 머릿속이 하얘지죠. 이것이 "인지 리셋"입니다. 이 앱의 전략은 단순합니다 — 전장을 C 메이저/A 마이너 하나로 줄여서 검은 건반의 소음을 없애고, 남는 두뇌 자원을 전부 화성의 논리와 소리에 쏟는 것.',
              '아래 건반으로 재즈의 심장인 II-V-I 진행을 먼저 들어보세요. 그리고 첫 연습문제로 워밍업을 시작합니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: 'Dm7 (II)', notes: ['D3', 'C4', 'F4', 'A4'] },
              { label: 'G7 (V)', notes: ['G3', 'B3', 'F4', 'A4'] },
              { label: 'Cmaj7 (I)', notes: ['C3', 'B3', 'E4', 'G4'] },
            ],
            exercises: [
              {
                id: 'ch1-ex1',
                title: '워밍업: C 메이저 트라이어드',
                prompt: '우리의 "집"인 C 메이저 3화음(C·E·G)을 건반에서 눌러보세요.',
                mode: 'chord',
                target: ['C4', 'E4', 'G4'],
                hint: '도·미·솔 — 흰 건반 하나씩 건너뛰며 3개.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch2',
        number: 2,
        title: '10x 팩터의 발견',
        tagline: 'C 하나로 줄이면 10배 빨리 이해된다',
        steps: [
          {
            id: 'ch2-s1',
            title: '전장을 하나로 줄이는 실험',
            body: [
              '연습 시간의 90%를 "다음 음이 뭐지?"에 쓰고 10%만 "이 소리가 어떤가?"에 쓰고 있다면, 음악이 아니라 타이핑을 배우고 있는 겁니다.',
              '모든 곡을 C로 옮겨서 연습하면 조표 처리에 쓰이던 에너지가 전부 깊은 듣기와 기능 화성의 논리로 향합니다. D마이너는 항상 II, G는 항상 V — 패턴이 눈에 보이기 시작합니다. C에서 배운 자원은 다른 C 곡에 즉시 재사용되므로 학습이 누적됩니다. 이것이 10x 팩터입니다.',
              'C 메이저 스케일은 이 랩의 지도입니다. 순서대로 짚으며 지형을 익혀보세요.',
            ],
            demoRange: ['C4', 'C6'],
            demos: [{ label: 'C 메이저 스케일 듣기', notes: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'], arpeggio: true }],
            exercises: [
              {
                id: 'ch2-ex1',
                title: 'C 메이저 스케일 연주',
                prompt: 'C4부터 C5까지 흰 건반을 순서대로 하나씩 눌러 올라가세요.',
                mode: 'sequence',
                target: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
                octaveMatters: true,
                hint: '흰 건반만, 왼쪽에서 오른쪽으로.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch3',
        number: 3,
        title: '독학 피아니스트 선언',
        tagline: '귀가 GPS, 이론은 지도',
        steps: [
          {
            id: 'ch3-s1',
            title: '소리가 판사다',
            body: [
              '이 방법의 위계는 학교와 반대입니다. 악보가 법이 아니라 귀가 최종 판사입니다. "프로"처럼 들리면, 재즈처럼 들리면, 마음을 움직이면 — 그게 정답입니다.',
              '아마추어(amateur)는 프랑스어로 "사랑하는 사람"이라는 뜻입니다. 즐기기 위해 치는 우리에게는 실험하고 실패할 자유가 있습니다. 이 자유를 무기로 씁니다.',
              'C 메이저의 그림자 짝꿍인 A 마이너도 우리 랩의 일부입니다. 같은 흰 건반, 다른 감정 — 직접 비교해보세요.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: 'C 메이저 (밝음)', notes: ['C4', 'E4', 'G4'] },
              { label: 'A 마이너 (어두움)', notes: ['A3', 'C4', 'E4'] },
            ],
            exercises: [
              {
                id: 'ch3-ex1',
                title: 'A 마이너 트라이어드',
                prompt: '랩의 어두운 반쪽, A 마이너 3화음(A·C·E)을 눌러보세요.',
                mode: 'chord',
                target: ['A3', 'C4', 'E4'],
                hint: 'C 메이저 3화음에서 전체를 흰 건반 두 칸 아래로.',
                range: ['C3', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch4',
        number: 4,
        title: '디지털 랩 설정',
        tagline: 'Transpose 버튼은 치트가 아니라 현미경',
        steps: [
          {
            id: 'ch4-s1',
            title: '두 가지 도구',
            body: [
              '① 악보 앱(Fakebook Pro, iReal Pro 등): 어떤 스탠더드든 한 번의 탭으로 C 메이저로 이조해서 봅니다. 플랫 4개짜리 상형문자가 Dm7, G7, Cmaj7 같은 익숙한 기호로 바뀝니다.',
              '② 디지털 피아노의 Transpose 버튼: 손은 편안한 C 위에서 움직이고, 귀는 Eb의 색을 듣습니다. 손과 귀의 이 분리가 가속 학습의 핵심입니다 — 나중에 트랜스포즈를 끄고 실제 키를 마주해도 귀가 이미 길을 압니다.',
              '이 랩의 좌표계는 "도수(degree)"입니다. C에서 I은 C, IV는 F, V는 G. 도수로 건반을 보는 연습을 해봅시다.',
            ],
            demoRange: ['C4', 'C6'],
            exercises: [
              {
                id: 'ch4-ex1',
                title: '도수 네비게이션: I → IV → V → I',
                prompt: 'C 메이저에서 I(C4), IV(F4), V(G4), I(C4) 순서로 루트를 눌러보세요.',
                mode: 'sequence',
                target: ['C4', 'F4', 'G4', 'C4'],
                octaveMatters: true,
                hint: 'C → F → G → C. 대부분의 대중음악이 이 세 기둥 위에 서 있습니다.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    id: 'block2',
    number: 2,
    title: '사운드의 골격 (구조적 기초)',
    chapters: [
      {
        id: 'ch5',
        number: 5,
        title: '가이드 톤 (3음과 7음), 재즈의 DNA',
        tagline: '두 개의 음이 코드의 모든 것을 말한다',
        steps: [
          {
            id: 'ch5-s1',
            title: '코드의 눈과 입',
            body: [
              '코드의 유전자는 단 두 음, 3음과 7음입니다. 3음은 "감정"(메이저=밝음, 마이너=어두움)을, 7음은 "의도"(쉬는 코드인지, 움직이려는 코드인지)를 말해줍니다. 이 둘만 치면 루트와 5음이 없어도 청자의 뇌가 나머지를 재구성합니다.',
              '반대로 루트는 베이스(왼손)가 칠 것이므로 오른손에서는 지루한 음이고, 5음은 메이저인지 마이너인지조차 알려주지 않는 "충전재"입니다. 초보 티를 벗는 첫걸음: 오른손에서 루트를 그만 두드리고 3음·7음에 집중하세요.',
              'G7이 재즈에서 가장 중요한 코드인 이유: 3음(B)과 7음(F)이 트라이톤을 이루며 C로 해결되고 싶어 하는 강한 긴장을 만들기 때문입니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: 'Cmaj7 가이드 톤 (E·B)', notes: ['E4', 'B4'] },
              { label: 'Dm7 가이드 톤 (F·C)', notes: ['F4', 'C5'] },
              { label: 'G7 가이드 톤 (B·F) — 트라이톤!', notes: ['B4', 'F4'] },
              { label: '가이드 톤 + 베이스 (Cmaj7)', notes: ['C3', 'E4', 'B4'] },
            ],
            exercises: [
              {
                id: 'ch5-ex1',
                title: 'Cmaj7의 가이드 톤',
                prompt: 'Cmaj7의 3음과 7음을 눌러보세요. (루트·5음은 치지 않습니다)',
                mode: 'chord',
                target: ['E4', 'B4'],
                hint: '3음 = E, 7음 = B.',
                range: ['C4', 'C6'],
              },
              {
                id: 'ch5-ex2',
                title: 'Dm7의 가이드 톤',
                prompt: 'Dm7의 3음과 7음을 눌러보세요.',
                mode: 'chord',
                target: ['F4', 'C5'],
                hint: '3음 = F, 7음 = C.',
                range: ['C4', 'C6'],
              },
              {
                id: 'ch5-ex3',
                title: 'G7의 가이드 톤 (재즈의 엔진)',
                prompt: 'G7의 3음과 7음 — 모든 현대 음악을 움직이는 트라이톤 — 을 눌러보세요.',
                mode: 'chord',
                target: ['B4', 'F4'],
                hint: '3음 = B, 7음 = F. 이 불안한 소리가 C로 돌아가고 싶어 합니다.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch6',
        number: 6,
        title: 'F3 경계선과 소리의 명료함',
        tagline: '저음역의 "진흙"을 피하는 물리 법칙',
        steps: [
          {
            id: 'ch6-s1',
            title: '베이스 지하실에는 공기가 필요하다',
            body: [
              '저음역의 음파는 길고 강력해서, 가까운 음 두 개(3도)를 함께 치면 배음이 충돌해 "진흙(mud)"이 됩니다. 어떤 코드를 치는지 알아들을 수 없는 소리 덩어리죠.',
              '기준선을 하나 정합니다: 가온 C(C4) 바로 아래의 F3. 이 경계 아래에서는 3도 간격을 절대 치지 않습니다. 허용되는 것은 ① 루트 단독/옥타브 ② 완전5도(1+5) ③ 열린 셸(1+7, 또는 3도를 옥타브 올린 1+10)뿐입니다.',
              '아래 데모에서 "진흙"과 "맑음"을 직접 비교해보세요. 귀가 진흙을 싫어하게 만드는 것이 목표입니다.',
            ],
            demoRange: ['C2', 'C5'],
            demos: [
              { label: '나쁜 예: 저음 3도 (C2+E2) — 진흙', notes: ['C2', 'E2'] },
              { label: '좋은 예: 완전5도 (C2+G2)', notes: ['C2', 'G2'] },
              { label: '프로의 선택: 1+10 (C2+E3)', notes: ['C2', 'E3'] },
            ],
            exercises: [
              {
                id: 'ch6-ex1',
                title: '지하실 정리 ①: 완전5도',
                prompt: '경계 아래에서 안전한 보이싱 — C2와 G2(완전5도)를 눌러보세요.',
                mode: 'chord',
                target: ['C2', 'G2'],
                octaveMatters: true,
                hint: '색은 없지만 힘이 있는 간격입니다.',
                range: ['C2', 'C5'],
              },
              {
                id: 'ch6-ex2',
                title: '지하실 정리 ②: 열린 10도',
                prompt: '3도를 옥타브 위로 올린 프로의 보이싱 — C2와 E3을 눌러보세요.',
                mode: 'chord',
                target: ['C2', 'E3'],
                octaveMatters: true,
                hint: '같은 E라도 한 옥타브 위에 있으면 파동이 충돌하지 않습니다.',
                range: ['C2', 'C5'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch7',
        number: 7,
        title: '왼손: 프레임 만들기 (셸 보이싱)',
        tagline: '두 음이면 충분하다',
        steps: [
          {
            id: 'ch7-s1',
            title: '세 가지 마스터 공식',
            body: [
              '왼손의 임무는 "지형 정의"입니다. 코드 전체를 움켜쥐려 하지 말고, 루트 + 컬러 음 하나 — 딱 두 음만 씁니다. 공식 A: 루트+7음(재즈의 표준, 다음 코드로의 추진력), 공식 B: 루트+3음(감정을 명확히; 낮으면 10도로), 공식 C: 루트+9음(처음부터 모던한 사운드).',
              '배타성의 규칙: 왼손에 7음과 9음을 같이 쌓지 않습니다. 하나를 고르고 나머지는 오른손에 맡기세요. 손이 이완되고 소리가 투명해집니다.',
              '[고급 핵] 전략적 점프: 저음에서 루트(+7음)를 치고 서스테인 페달로 "고정"한 뒤, 왼손을 중음역으로 날려 3음·9음 등을 보태면 오른손이 완전히 자유로워집니다.',
            ],
            demoRange: ['C2', 'C5'],
            demos: [
              { label: '공식 A: Cmaj7 (C+B)', notes: ['C3', 'B3'] },
              { label: '공식 A: Dm7 (D+C)', notes: ['D3', 'C4'] },
              { label: '공식 A: G7 (G+F)', notes: ['G2', 'F3'] },
              { label: '공식 C: Cmaj7 (C+D)', notes: ['C3', 'D3'] },
            ],
            exercises: [
              {
                id: 'ch7-ex1',
                title: 'Cmaj7 셸 (1+7)',
                prompt: '왼손 공식 A — Cmaj7의 루트 C3과 7음 B3을 눌러보세요.',
                mode: 'chord',
                target: ['C3', 'B3'],
                octaveMatters: true,
                range: ['C2', 'C5'],
              },
              {
                id: 'ch7-ex2',
                title: 'G7 셸 (1+7)',
                prompt: 'G7의 루트 G2와 7음 F3을 눌러보세요.',
                mode: 'chord',
                target: ['G2', 'F3'],
                octaveMatters: true,
                range: ['C2', 'C5'],
              },
              {
                id: 'ch7-ex3',
                title: 'II-V-I 셸 여행',
                prompt: '셸 보이싱만으로 II-V-I을 완주하세요. 각 코드의 두 음을 누르면 다음 코드로 넘어갑니다.',
                mode: 'progression',
                stages: [
                  { label: 'Dm7 (D3+C4)', notes: ['D3', 'C4'] },
                  { label: 'G7 (G2+F3)', notes: ['G2', 'F3'] },
                  { label: 'Cmaj7 (C3+B3)', notes: ['C3', 'B3'] },
                ],
                octaveMatters: true,
                hint: '엄지는 거의 움직이지 않습니다. 최소 이동이 프로의 비밀.',
                range: ['C2', 'C5'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch8',
        number: 8,
        title: '오른손: 컬러와 멜로디',
        tagline: '멜로디는 항상 맨 위에',
        steps: [
          {
            id: 'ch8-s1',
            title: '리드 노트의 법칙',
            body: [
              '사람의 귀는 항상 가장 높은 음을 따라갑니다. 그러므로 절대 규칙: 멜로디는 오른손에서 가장 높은 음이어야 합니다. 컬러 음들은 목걸이 구슬처럼 멜로디 아래에 매답니다.',
              '채우기 우선순위: ① 3음(심장 — 왼손이 안 치면 오른손이 반드시) ② 확장음(9·11·13 — 반짝임) ③ 5음(여유 있으면). 다섯 음을 움켜쥐지 말고 선택적 미니멀리즘으로.',
              '예시: Fly Me To The Moon의 첫 멜로디가 C5라면 — 새끼손가락이 C5(멜로디), 그 아래 B4와 E4를 받치면 즉석 재즈 사운드 완성.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: '멜로디만 (C5)', notes: ['C5'] },
              { label: '멜로디 + 컬러 (E4·B4·C5)', notes: ['E4', 'B4', 'C5'] },
              { label: '풀 보이싱 (왼손 셸 포함)', notes: ['A2', 'G3', 'E4', 'B4', 'C5'] },
            ],
            exercises: [
              {
                id: 'ch8-ex1',
                title: '멜로디에 컬러 매달기',
                prompt: '멜로디 C5를 맨 위에 두고, 그 아래 B4와 E4를 함께 눌러보세요.',
                mode: 'chord',
                target: ['E4', 'B4', 'C5'],
                octaveMatters: true,
                hint: '가장 높은 음이 멜로디. 나머지는 그 아래에서 화성을 칠합니다.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    id: 'block3',
    number: 3,
    title: '컬러 사전 (확장음과 텐션)',
    chapters: [
      {
        id: 'ch9',
        number: 9,
        title: '9음: 세련됨을 향한 첫걸음',
        tagline: '동요 소리를 벗어나는 마법의 음, D',
        steps: [
          {
            id: 'ch9-s1',
            title: '커피에 넣는 크림 한 방울',
            body: [
              '기본 3화음(C·E·G)은 깨끗하지만 너무 예측 가능한 "동요 사운드"입니다. 여기에 9음을 넣으면 즉시 성숙해집니다. C 랩에서 9음의 이름은 D — 흰 건반이고, C 바로 옆이라 손을 벌릴 필요도 없습니다.',
              '10x 핵: 손을 9도로 뻗지 말고 압축하세요. C-E-G 대신 D-E-G를 치면(베이스는 왼손 C) D와 E의 작은 마찰이 프로들이 말하는 "클러스터" — 모던하고 밀도 있는 사운드가 됩니다.',
              '세 기둥에 적용: Cmaj9(꿈꾸는 소리), Dm9(멜랑콜리 재즈, 9음=E), G9(품격 있는 긴장, 9음=A). 오늘부터 D는 여러분의 "안전 지대"입니다 — 뭘 칠지 모르겠으면 D를 찾으세요.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: '기본 C (동요 소리)', notes: ['C4', 'E4', 'G4'] },
              { label: 'Cmaj9 (영화 음악)', notes: ['C3', 'B3', 'D4', 'E4', 'G4'] },
              { label: 'Dm9 (쿨 재즈)', notes: ['D3', 'C4', 'E4', 'F4', 'A4'] },
              { label: 'G9 (스윙 오케스트라)', notes: ['G2', 'F3', 'A4', 'B4', 'D5'] },
            ],
            exercises: [
              {
                id: 'ch9-ex1',
                title: 'Cmaj9 보이싱',
                prompt: '왼손 셸(C3+B3) 위에 오른손 D4·E4·G4를 얹어 Cmaj9를 완성하세요.',
                mode: 'chord',
                target: ['C3', 'B3', 'D4', 'E4', 'G4'],
                octaveMatters: true,
                hint: 'D와 E가 붙어 있는 마찰이 핵심입니다. 엄지+검지로.',
                range: ['C2', 'C6'],
              },
              {
                id: 'ch9-ex2',
                title: 'G9 보이싱',
                prompt: '왼손 셸(G2+F3) 위에 오른손 A4·B4·D5를 얹어 G9을 만들어보세요.',
                mode: 'chord',
                target: ['G2', 'F3', 'A4', 'B4', 'D5'],
                octaveMatters: true,
                hint: '기본 G7은 컨트리, G9은 브로드웨이.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch10',
        number: 10,
        title: '11음의 미스터리 (F vs F#)',
        tagline: '메이저 코드 위의 F는 적, F#은 영화음악',
        steps: [
          {
            id: 'ch10-s1',
            title: '피해야 할 음과 리디안 핵',
            body: [
              '충격적 사실: C 메이저 코드 위에서 자연 F는 최악의 선택입니다. 코드의 심장인 3음(E)과 반음으로 충돌해 소리를 탁하고 우유부단하게 만들죠. 그래서 프로들은 이를 "어보이드 노트(avoid note)"라 부릅니다.',
              '해결책은 음을 빼는 게 아니라 올리는 것: F → F#. 이 #11이 바로 리디안(Lydian) 사운드 — 할리우드 작곡가들과 모던 피아니스트들이 사랑하는, 떠 있는 듯한 공간감입니다. 우리 랩에 처음으로 초대되는 검은 건반입니다.',
              '단, F가 유효한 곳도 알아두세요: Dm7에서는 3음(필수!), G7sus4에서는 서스펜션, 그리고 지나가는 음으로는 OK. 문제는 메이저 코드 위에 머무를 때뿐입니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: '나쁜 예: Cmaj7 + 자연 F (탁함)', notes: ['C3', 'B3', 'E4', 'F4'] },
              { label: '좋은 예: Cmaj7#11 (시네마틱)', notes: ['C3', 'B3', 'E4', 'D4', 'F#4'] },
            ],
            exercises: [
              {
                id: 'ch10-ex1',
                title: '귀 테스트: F에서 F#으로',
                prompt: '먼저 F4를 누르고(탁한 긴장), 반음 위 F#4로 옮겨보세요(빛나는 긴장).',
                mode: 'sequence',
                target: ['F4', 'F#4'],
                octaveMatters: true,
                hint: '반음 하나가 "답답함"을 "아로마"로 바꿉니다.',
                range: ['C4', 'C6'],
              },
              {
                id: 'ch10-ex2',
                title: 'Cmaj7#11 — 리디안 보이싱',
                prompt: '왼손 셸(C3+B3) 위에 오른손 3음·9음·#11(E4·D4·F#4)을 얹어보세요.',
                mode: 'chord',
                target: ['C3', 'B3', 'D4', 'E4', 'F#4'],
                octaveMatters: true,
                hint: 'SF 영화의 한 장면 같은 소리가 나면 성공.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch11',
        number: 11,
        title: '13음과 빅밴드 사운드',
        tagline: '5음을 죽이고 13음을 살려라',
        steps: [
          {
            id: 'ch11-s1',
            title: '오케스트라를 거실로',
            body: [
              '13음은 6음을 옥타브 위로 올린 음(C에서는 A)입니다. 재즈에서 13음은 "추가"가 아니라 "럭셔리 대체재"입니다. 규칙: 13음을 쓰려면 먼저 5음을 빼세요. 5음은 아무 정보도 주지 않는 고아 음입니다.',
              'G7에서 5음(D)을 빼고 13음(E)을 넣으면 캠프파이어 기타 반주가 럭셔리 오케스트라 코드로 변합니다. 이것이 G13 — 스윙 스탠더드의 프레이즈 끝을 장식하는 클래식 사운드입니다.',
              '주의: 13음은 "공기 같은" 음이라 반드시 중·고음역에 두세요. 낮게 치면 1950년대 글래머 대신 오래된 볼레로가 됩니다.',
            ],
            demoRange: ['C2', 'C6'],
            demos: [
              { label: '기본 G7', notes: ['G2', 'G3', 'B3', 'D4', 'F4'] },
              { label: 'G13 (빅밴드!)', notes: ['G2', 'F3', 'B4', 'E5'] },
              { label: 'Cmaj13 (벨벳)', notes: ['C3', 'B3', 'E4', 'A4'] },
            ],
            exercises: [
              {
                id: 'ch11-ex1',
                title: 'G13 만들기',
                prompt: '왼손 셸(G2+F3), 오른손 3음(B4)+13음(E5). 5음(D)은 치지 않습니다!',
                mode: 'chord',
                target: ['G2', 'F3', 'B4', 'E5'],
                octaveMatters: true,
                hint: '높은 E가 금관 섹션의 광채를 만듭니다.',
                range: ['C2', 'C6'],
              },
              {
                id: 'ch11-ex2',
                title: 'Cmaj13 만들기',
                prompt: '왼손 셸(C3+B3) 위에 3음(E4)과 13음(A4)을 얹어보세요.',
                mode: 'chord',
                target: ['C3', 'B3', 'E4', 'A4'],
                octaveMatters: true,
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch12',
        number: 12,
        title: '클러스터의 마법',
        tagline: '붙어 있는 건반이 모던함을 만든다',
        steps: [
          {
            id: 'ch12-s1',
            title: '마찰을 즐기는 법',
            body: [
              '보통 코드는 3도(건반 하나 걸러 하나)로 쌓지만, 클러스터는 2도 — 바로 옆 건반끼리 칩니다. 각 음을 구분시키려는 게 아니라 "질감"을 만드는 기법으로, Bill Evans나 Brad Mehldau의 밀도 있는 모던 사운드의 비밀입니다. 게다가 손을 벌릴 필요가 없어 물리적으로 더 쉽습니다.',
              'C 랩의 3대 클러스터: ① 9음 클러스터 D+E (Cmaj7 위에서) ② 도미넌트 클러스터 F+G 또는 A+B (G7 위에서) ③ 해결 클러스터 B+C (도착한 Cmaj7 위에서).',
              '엄지 핵: 옆 건반이므로 엄지 옆면 하나로 두 건반을 동시에 누를 수 있습니다. 그리고 절대 규칙 — 클러스터는 가온 C 위쪽 "빛의 영역" 전용입니다. F3 아래로 내리면 모던함이 진흙이 됩니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: '9음 클러스터: Cmaj7 + D·E', notes: ['C3', 'B3', 'D4', 'E4'] },
              { label: '도미넌트 클러스터: G7 + A·B', notes: ['G2', 'F3', 'A4', 'B4'] },
              { label: '해결 클러스터: B·C', notes: ['C3', 'E4', 'G4', 'B4', 'C5'] },
            ],
            exercises: [
              {
                id: 'ch12-ex1',
                title: '9음 클러스터 (D+E)',
                prompt: '재즈 피아니스트의 "일용할 양식" — D4와 E4를 함께 눌러보세요.',
                mode: 'chord',
                target: ['D4', 'E4'],
                octaveMatters: true,
                hint: '엄지와 검지, 또는 엄지 하나로.',
                range: ['C4', 'C6'],
              },
              {
                id: 'ch12-ex2',
                title: '도미넌트 클러스터 (A+B)',
                prompt: 'G7 위에서 13음(A4)과 3음(B4)을 붙여 눌러보세요 — 모던 금관 편곡의 소리.',
                mode: 'chord',
                target: ['A4', 'B4'],
                octaveMatters: true,
                range: ['C4', 'C6'],
              },
              {
                id: 'ch12-ex3',
                title: '해결 클러스터 (B+C)',
                prompt: '집에 도착해서도 긴장을 살짝 남기는 소리 — B4와 C5를 함께.',
                mode: 'chord',
                target: ['B4', 'C5'],
                octaveMatters: true,
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    id: 'block4',
    number: 4,
    title: '하모니 인 액션 (움직임과 핵)',
    chapters: [
      {
        id: 'ch13',
        number: 13,
        title: '4도 사이클과 스탠더드의 지도',
        tagline: '재즈는 무작위가 아니라 고속도로다',
        steps: [
          {
            id: 'ch13-s1',
            title: '화성의 중력 법칙',
            body: [
              '코드는 거의 자석처럼 완전4도 위(=5도 아래)의 코드로 해결되려 합니다. G를 치면 귀가 C를 원하고, E를 치면 A를 찾죠. 이것이 4도 사이클 — 스탠더드의 90%를 움직이는 비밀 엔진입니다.',
              '재즈의 로드맵: B → E → A → D → G → C → F. 이 순서를 외우면 리얼북 대부분의 내비게이션 코드를 해독한 겁니다. Autumn Leaves도 Am7(VI) → Dm7(II) → G7(V) → Cmaj7(I), 그냥 사이클의 한 조각입니다.',
              '이 지도가 있으면 코드에 "반응"하지 않고 "예측"하게 됩니다. 다음이 보이니까 손이 미리 준비되고, 남는 여유는 컬러와 텐션에 씁니다.',
            ],
            demoRange: ['C2', 'C5'],
            demos: [
              { label: '4도 사이클 베이스 여행 듣기', notes: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F3'], arpeggio: true },
            ],
            exercises: [
              {
                id: 'ch13-ex1',
                title: '내비게이터: 사이클 완주',
                prompt: '왼손 베이스로 사이클을 완주하세요: B2 → E3 → A2 → D3 → G2 → C3 → F3.',
                mode: 'sequence',
                target: ['B2', 'E3', 'A2', 'D3', 'G2', 'C3', 'F3'],
                octaveMatters: true,
                hint: '각 음이 다음 음으로 "떨어지는" 중력을 느껴보세요.',
                range: ['C2', 'C5'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch14',
        number: 14,
        title: '직관적 보이스 리딩 (움직임의 경제학)',
        tagline: '손이 덜 움직일수록 소리는 더 노래한다',
        steps: [
          {
            id: 'ch14-s1',
            title: '7음은 다음 코드의 3음으로 떨어진다',
            body: [
              '프로의 손은 거의 움직이지 않는데 소리는 거대합니다. 비밀은 보이스 리딩 — 코드에서 코드로 갈 때 각 손가락이 최소한만 움직이는 기술입니다. 유지할 수 있는 음은 유지하고, 움직여야 하면 가장 가까운 음으로.',
              '재즈의 영혼인 마스터 연결: 한 코드의 7음이 다음 코드의 3음으로 반음 떨어집니다. Dm7의 C(7음) → G7의 B(3음), G7의 F(7음) → Cmaj7의 E(3음). 복잡한 세 코드를 손가락 몇 밀리미터 이동으로 연주하는 거죠.',
              '이 "손가락 페달 효과"가 코드들을 유기적으로 섞어주므로, 서스테인 페달은 색칠용으로만 아껴 쓸 수 있게 됩니다 — 그것이 클럽 피아니스트의 수정 같은 명료함입니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: 'Dm7: F+C', notes: ['D3', 'F4', 'C5'] },
              { label: 'G7: F 유지, C→B', notes: ['G2', 'F4', 'B4'] },
              { label: 'Cmaj7: B 유지, F→E', notes: ['C3', 'E4', 'B4'] },
            ],
            exercises: [
              {
                id: 'ch14-ex1',
                title: '접착된 손가락: II-V-I 보이스 리딩',
                prompt: '가이드 톤의 최소 이동으로 II-V-I을 완주하세요. 어떤 음이 유지되고 어떤 음이 반음만 움직이는지 느껴보세요.',
                mode: 'progression',
                stages: [
                  { label: 'Dm7 (F4+C5)', notes: ['F4', 'C5'] },
                  { label: 'G7 (F4 유지 + C5→B4)', notes: ['F4', 'B4'] },
                  { label: 'Cmaj7 (B4 유지 + F4→E4)', notes: ['E4', 'B4'] },
                ],
                octaveMatters: true,
                hint: '매 단계에서 한 음은 그대로, 한 음만 반음/온음 아래로.',
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch15',
        number: 15,
        title: '도미넌트 텐션 (V7의 향신료)',
        tagline: '더러울수록(좋은 의미로) 해결은 달콤하다',
        steps: [
          {
            id: 'ch15-s1',
            title: 'G7에 뿌리는 세 가지 향신료',
            body: [
              '도미넌트(G7)의 임무는 불안정을 만드는 것 — 여기서만큼은 "더 불협할수록 좋다"는 역설이 성립합니다. 깨끗한 G7은 동요, 알터레이션이 들어간 G7은 새벽 3시의 뉴욕 클럽입니다.',
              '3대 향신료: ① b9(Ab) — 어둡고 플라멩코 같은 드라마 ② #11(C#) — 전기가 흐르는 듯한 리디안 도미넌트의 광채 ③ b13(Eb) — 노스탤지어의 심장, 해결음 E로 반음 하강하는 강력한 추진력.',
              '한 방에 프로 되기 — 얼터드 코드(G7alt): 왼손 셸(G+F), 오른손 3음(B)+b13(Eb)+b9(Ab). 흑백 건반이 섞인 클러스터의 마찰이야말로 재즈 피아노에서 가장 "프로"인 소리입니다. 단, 향신료는 모두 오른손 중·고음역에! 저음에서 치면 쓰레기차 소리가 됩니다.',
            ],
            demoRange: ['C2', 'C6'],
            demos: [
              { label: '깨끗한 G7 (동요)', notes: ['G2', 'F3', 'B3', 'D4'] },
              { label: 'G7alt (새벽의 클럽)', notes: ['G2', 'F3', 'B3', 'Eb4', 'Ab4'] },
              { label: '해결: Cmaj9 (아침 햇살)', notes: ['C3', 'B3', 'D4', 'E4', 'G4'] },
            ],
            exercises: [
              {
                id: 'ch15-ex1',
                title: 'G7alt 만들기',
                prompt: '왼손 셸(G2+F3) 위에 오른손 3음(B3)·b13(Eb4)·b9(Ab4)을 얹어보세요.',
                mode: 'chord',
                target: ['G2', 'F3', 'B3', 'Eb4', 'Ab4'],
                octaveMatters: true,
                hint: '검은 건반 둘(Eb·Ab)과 흰 건반(B)이 만드는 긴장.',
                range: ['C2', 'C6'],
              },
              {
                id: 'ch15-ex2',
                title: '어둠에서 빛으로: 긴장과 해결',
                prompt: 'G7alt의 어둠을 만든 뒤, 순백의 Cmaj7으로 해결하세요.',
                mode: 'progression',
                stages: [
                  { label: 'G7alt (긴장)', notes: ['G2', 'F3', 'B3', 'Eb4', 'Ab4'] },
                  { label: 'Cmaj7 (해결)', notes: ['C3', 'E4', 'G4', 'B4'] },
                ],
                octaveMatters: true,
                hint: '검은 건반의 어둠 → 흰 건반의 빛. 이 대비가 재즈의 감동입니다.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch16',
        number: 16,
        title: '트라이톤 대리화음: 반음의 지름길',
        tagline: '목적지 반음 위의 코드를 쳐라',
        steps: [
          {
            id: 'ch16-s1',
            title: 'G7 대신 Db7',
            body: [
              '해커의 규칙 한 줄: C로 가고 싶으면, 도미넌트를 목적지 반음 위 코드(Db7)로 바꿔라. 이러면 베이스가 D → Db → C로 실크처럼 반음씩 내려갑니다. 4도 도약(G→C)이 크로매틱 슬라이드로 바뀌는 거죠.',
              '왜 통할까요? G7과 Db7은 같은 엔진을 공유합니다. G7의 생명인 가이드 톤 B(3음)와 F(7음)가, Db7에서는 F(3음)와 B(7음)로 — 정확히 같은 두 음입니다. 귀에는 같은 긴장, 차체만 바뀐 셈입니다.',
              '실행법: 왼손은 Db 루트(원하면 1+7 셸 = Db+B), 오른손은 이미 아는 G7의 가이드 톤(F·B)을 그대로! 청자는 예상한 G 대신 뜻밖의 커브를 듣고, 그 커브는 완벽하게 해결됩니다.',
            ],
            demoRange: ['C2', 'C6'],
            demos: [
              { label: '정공법: Dm7 → G7 → C', notes: ['D3', 'G2', 'C3'], arpeggio: true },
              { label: '지름길: Dm7 → Db7 → C', notes: ['D3', 'Db3', 'C3'], arpeggio: true },
              { label: 'Db7 보이싱', notes: ['Db3', 'F4', 'B4'] },
            ],
            exercises: [
              {
                id: 'ch16-ex1',
                title: '반음 슬라이드 베이스',
                prompt: '베이스로 반음 하강을 느껴보세요: D3 → Db3 → C3.',
                mode: 'sequence',
                target: ['D3', 'Db3', 'C3'],
                octaveMatters: true,
                range: ['C2', 'C5'],
              },
              {
                id: 'ch16-ex2',
                title: '트라이톤 대리 II-V-I',
                prompt: 'G7 자리에 Db7을 넣은 진행을 완주하세요. 오른손 가이드 톤이 거의 안 움직이는 걸 확인!',
                mode: 'progression',
                stages: [
                  { label: 'Dm7 (D3+F4+C5)', notes: ['D3', 'F4', 'C5'] },
                  { label: 'Db7 (Db3+F4+B4)', notes: ['Db3', 'F4', 'B4'] },
                  { label: 'Cmaj7 (C3+E4+B4)', notes: ['C3', 'E4', 'B4'] },
                ],
                octaveMatters: true,
                hint: 'F는 그대로, C→B→B. 베이스만 반음씩 미끄러집니다.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────
  {
    id: 'block5',
    number: 5,
    title: '자유와 이주 (즉흥연주와 연습)',
    chapters: [
      {
        id: 'ch17',
        number: 17,
        title: '반음의 황금률과 실수 관리',
        tagline: '나쁜 음은 없다, 늦은 해결이 있을 뿐',
        steps: [
          {
            id: 'ch17-s1',
            title: '실수를 스타일로 바꾸는 법',
            body: [
              '재즈의 공리: 잘못 누른 음은 "에러"가 아니라 "최대 긴장"입니다. 거기서 얼어붙으면 실수로 들리지만, 반음 위나 아래의 인접 건반으로 옮기면 청자의 귀는 그것을 의도된 크로매틱 어프로치로 등록합니다.',
              '실수 처리 프로토콜: ① 음을 숨기지 말고 아주 잠깐 유지 ② 부드럽게 인접한 흰 건반으로 해결. 방금 여러분은 "실수한 피아니스트"에서 "비밥 언어를 구사하는 피아니스트"가 됐습니다. 리듬만 깨지 않으면 99%는 의도로 들립니다.',
              '단, 왼손 베이스(F3 아래)의 실수는 꾸미지 말고 다음 박에서 바로 올바른 루트로 점프하세요. 베이스는 빨리 고치면 귀가 관대합니다.',
            ],
            demoRange: ['C4', 'C6'],
            demos: [
              { label: '크로매틱 어프로치: Eb → E', notes: ['Eb4', 'E4'], arpeggio: true },
              { label: '크로매틱 어프로치: Ab → G', notes: ['Ab4', 'G4'], arpeggio: true },
            ],
            exercises: [
              {
                id: 'ch17-ex1',
                title: '의도된 실수 ①: Eb → E',
                prompt: '"틀린" Eb4를 당당히 누른 뒤, 반음 위 E4로 해결하세요.',
                mode: 'sequence',
                target: ['Eb4', 'E4'],
                octaveMatters: true,
                range: ['C4', 'C6'],
              },
              {
                id: 'ch17-ex2',
                title: '의도된 실수 ②: Ab → G',
                prompt: 'Ab4를 누른 뒤 반음 아래 G4로 해결하세요. 위로도 아래로도 해결할 수 있습니다.',
                mode: 'sequence',
                target: ['Ab4', 'G4'],
                octaveMatters: true,
                range: ['C4', 'C6'],
              },
              {
                id: 'ch17-ex3',
                title: '비밥 라인 만들기',
                prompt: '크로매틱을 섞은 라인을 쳐보세요: E4 → Eb4 → D4 → C4. (틀린 음이 지나가는 음이 되는 순간)',
                mode: 'sequence',
                target: ['E4', 'Eb4', 'D4', 'C4'],
                octaveMatters: true,
                range: ['C4', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch18',
        number: 18,
        title: '3계층 즉흥연주 (리스크 레벨)',
        tagline: '스케일이 아니라 긴장도의 문제다',
        steps: [
          {
            id: 'ch18-s1',
            title: '투자 포트폴리오처럼 솔로하기',
            body: [
              '솔로가 두려운 이유는 "무슨 스케일?"이라는 잘못된 질문 때문입니다. 올바른 질문은 "지금 얼마나 긴장을 만들까?" — 즉흥연주를 3개의 리스크 계층으로 나눕니다.',
              '계층 1 (리스크 0, 안전 자산): 코드 톤(1·3·5·7)만. 나쁘게 들리는 것이 물리적으로 불가능한 영역. 음이 적으니 진짜 중요한 리듬에 집중하게 됩니다. 계층 2 (저위험, 우아함): 자연 확장음 — Cmaj7 위의 D(9)와 A(13), Dm7 위의 E(9)와 G(11). 프레이즈를 루트가 아닌 9음으로 끝내면 질문이 공중에 떠 있는 듯한 세련됨이 생깁니다. 계층 3 (고위험, 프로의 경계): b9·#11·b13과 반음 어프로치 — 검은 건반의 스파이스.',
              '해커의 전략: 80%는 계층 1·2, 20%만 계층 3. 피라미드처럼 — 바닥(계층1)에서 시작해, 올라가며(계층2) 색을 더하고, 클라이맥스(계층3)를 찍고, 다시 내려와(계층1) 집에 돌아옵니다.',
            ],
            demoRange: ['C3', 'C6'],
            demos: [
              { label: '계층 1: Cmaj7 코드 톤', notes: ['C4', 'E4', 'G4', 'B4'], arpeggio: true },
              { label: '계층 2: 9음과 13음 (D·A)', notes: ['D4', 'A4'], arpeggio: true },
              { label: '계층 3: 크로매틱 (F# → G)', notes: ['F#4', 'G4'], arpeggio: true },
            ],
            exercises: [
              {
                id: 'ch18-ex1',
                title: '계층 1: 안전 자산',
                prompt: 'Cmaj7의 코드 톤 4개(C·E·G·B)를 모두 눌러보세요. 옥타브는 자유!',
                mode: 'chord',
                target: ['C4', 'E4', 'G4', 'B4'],
                hint: '이 4개 음만으로 솔로해도 절대 틀리지 않습니다.',
                range: ['C3', 'C6'],
              },
              {
                id: 'ch18-ex2',
                title: '계층 2: 우아한 확장',
                prompt: 'Cmaj7 위에서 쓸 수 있는 자연 확장음 — 9음(D)과 13음(A)을 눌러보세요.',
                mode: 'chord',
                target: ['D4', 'A4'],
                range: ['C3', 'C6'],
              },
              {
                id: 'ch18-ex3',
                title: '계층 3: 스파이스 후 귀가',
                prompt: '피라미드 하강: 크로매틱 F#4로 긴장을 만들고 → G4 → E4 → C4로 집에 돌아오세요.',
                mode: 'sequence',
                target: ['F#4', 'G4', 'E4', 'C4'],
                octaveMatters: true,
                range: ['C3', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch19',
        number: 19,
        title: '3~6개월 훈련 플랜',
        tagline: '100곡을 얕게 말고, 20곡을 DNA까지',
        steps: [
          {
            id: 'ch19-s1',
            title: '해커의 Top 20 로드맵',
            body: [
              '2개월씩 3단계. 1단계(기초와 구조): 셸 보이싱·가이드 톤·F3 규칙 — Autumn Leaves, Blue Bossa, Fly Me to the Moon, All of Me, Satin Doll, Take the A Train, Summertime. 2단계(컬러와 밀도): 9음·13음·#11·클러스터, 기본 3화음 금지 — Black Orpheus, Cantaloupe Island, Watermelon Man, All the Things You Are, Misty, Girl From Ipanema, On Green Dolphin Street. 3단계(고급 해커): 트라이톤 대리·얼터드 텐션·3계층 즉흥 — Beautiful Love, Blue in Green, How High the Moon, Solar, Wave, Stella by Starlight.',
              '매일 45분 루틴: 워밍업 10분(4도 사이클 + 셸/클러스터) → 이달의 스탠더드 15분(F3 규칙 + 보이스 리딩) → 3계층 즉흥 15분 → 자유 연주 5분(Transpose를 무작위 키로 돌려 귀 테스트).',
              '아래는 지금까지 배운 전부를 하나로 묶는 졸업 시험입니다. 셸 + 확장음 + 보이스 리딩이 모두 들어간 풀 II-V-I을 완주하세요.',
            ],
            demoRange: ['C2', 'C6'],
            demos: [
              { label: '졸업 진행 미리 듣기: Dm7 → G13 → Cmaj9', notes: ['D3', 'F4', 'C5'] },
              { label: 'G13', notes: ['G2', 'F3', 'B4', 'E5'] },
              { label: 'Cmaj9', notes: ['C3', 'B3', 'D4', 'E4', 'G4'] },
            ],
            exercises: [
              {
                id: 'ch19-ex1',
                title: '졸업 시험: 풀 컬러 II-V-I',
                prompt: '배운 모든 것을 담은 진행을 완주하세요: Dm7(셸+가이드톤) → G13(빅밴드) → Cmaj9(영화 음악 엔딩).',
                mode: 'progression',
                stages: [
                  { label: 'Dm7 (D3+F4+C5)', notes: ['D3', 'F4', 'C5'] },
                  { label: 'G13 (G2+F3+B4+E5)', notes: ['G2', 'F3', 'B4', 'E5'] },
                  { label: 'Cmaj9 (C3+B3+D4+E4+G4)', notes: ['C3', 'B3', 'D4', 'E4', 'G4'] },
                ],
                octaveMatters: true,
                hint: '급하지 않게. 각 코드의 색을 음미하면서.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
      {
        id: 'ch20',
        number: 20,
        title: '조성 이주: 랩을 떠나며',
        tagline: '음이 아니라 기능이 중요하다',
        steps: [
          {
            id: 'ch20-s1',
            title: '동심원 전략',
            body: [
              'C에서 배운 것은 "음 목록"이 아니라 "관계의 시스템"입니다. 다른 키는 이미 아는 현실에 씌우는 필터일 뿐. 이주는 동심원으로: 먼저 임시표 1개짜리 F 메이저(Bb 하나)와 G 메이저(F# 하나), 그다음 2개짜리 Bb와 D로.',
              '이주 프로토콜: ① 앱에서 C로 이조해 논리 분석 ② Transpose 버튼으로 실제 키의 색을 귀에 입력 ③ 트랜스포즈를 끄고 실제 키에서 셸(루트+7음)만 먼저. 손 스팬의 근육 기억은 그대로 — 엄지가 검은 건반에 착지할 뿐입니다.',
              '기능 대응표 — 토닉(I): C→F→G / 도미넌트(V): G→C→D / 9음: D→G→A / #11: F#→B→C#. 아래에서 F와 G 메이저의 II-V-I으로 첫 이주를 직접 해보세요. 축하합니다 — 이제 랩은 여러분 안에 있습니다.',
            ],
            demoRange: ['C2', 'C6'],
            demos: [
              { label: 'F 메이저의 II-V-I 듣기', notes: ['G2', 'Bb3', 'F4'] },
              { label: 'C7', notes: ['C3', 'Bb3', 'E4'] },
              { label: 'Fmaj7', notes: ['F2', 'A3', 'E4'] },
            ],
            exercises: [
              {
                id: 'ch20-ex1',
                title: '첫 이주: F 메이저의 II-V-I',
                prompt: 'C에서 배운 구조를 F로 옮기세요: Gm7 → C7 → Fmaj7 (루트+가이드 톤). "다른 음"은 Bb 하나뿐!',
                mode: 'progression',
                stages: [
                  { label: 'Gm7 (G2+Bb3+F4)', notes: ['G2', 'Bb3', 'F4'] },
                  { label: 'C7 (C3+Bb3+E4)', notes: ['C3', 'Bb3', 'E4'] },
                  { label: 'Fmaj7 (F2+A3+E4)', notes: ['F2', 'A3', 'E4'] },
                ],
                octaveMatters: true,
                hint: 'Bb는 유지되다가, 7음→3음 반음 하강이 그대로 재현됩니다.',
                range: ['C2', 'C6'],
              },
              {
                id: 'ch20-ex2',
                title: '두 번째 이주: G 메이저의 II-V-I',
                prompt: '이번엔 G 메이저: Am7 → D7 → Gmaj7. "다른 음"은 F# 하나뿐!',
                mode: 'progression',
                stages: [
                  { label: 'Am7 (A2+C4+G4)', notes: ['A2', 'C4', 'G4'] },
                  { label: 'D7 (D3+C4+F#4)', notes: ['D3', 'C4', 'F#4'] },
                  { label: 'Gmaj7 (G2+B3+F#4)', notes: ['G2', 'B3', 'F#4'] },
                ],
                octaveMatters: true,
                hint: '같은 지도, 다른 출발점. C 랩의 논리가 그대로 작동합니다.',
                range: ['C2', 'C6'],
              },
            ],
          },
        ],
      },
    ],
  },
]

export const ALL_CHAPTERS = CURRICULUM.flatMap((b) => b.chapters)

export function chapterExerciseIds(chapterId: string): string[] {
  const ch = ALL_CHAPTERS.find((c) => c.id === chapterId)
  if (!ch) return []
  return ch.steps.flatMap((s) => (s.exercises ?? []).map((e) => e.id))
}

export const TOTAL_EXERCISES = ALL_CHAPTERS.reduce(
  (n, ch) => n + ch.steps.reduce((m, s) => m + (s.exercises?.length ?? 0), 0),
  0,
)
