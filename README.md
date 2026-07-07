# 🎹 Piano in C — C 메이저 재즈 피아노 랩

"C Jazz Piano" 교재(전자책)를 기반으로 만든 **재즈 피아노 독학 웹앱**입니다.
모든 학습은 C 메이저/A 마이너 랩 안에서 진행되며, 각 챕터마다 소리 나는 건반 데모와
건반으로 직접 푸는 연습문제가 있습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 프로덕션 빌드 (dist/) — 정적 호스팅 가능
```

## 구성

- **5개 블록 / 20개 챕터 / 37개 연습문제** — 원서의 커리큘럼을 한국어로 요약·재구성
- **연습문제 3가지 유형**
  - `chord` — 제시된 음들을 (순서 무관) 모두 누르면 정답
  - `sequence` — 음을 순서대로 누르기 (틀리면 처음부터)
  - `progression` — II-V-I 같은 코드 진행을 단계별로 완성
- **데모 버튼** — 각 보이싱을 하이라이트와 함께 재생 (진흙 vs 맑음 비교 등)
- **자유 연주 모드** — C2~C7 건반 + 빠른 참조 카드
- **학습기록** — 연습문제 완료 상태가 localStorage에 자동 저장, 헤더의 "기록 리셋"으로 초기화

## 기술 스택

| 영역 | 선택 | 이유 |
|---|---|---|
| 빌드 | Vite 6 | 즉시 HMR, 최적화된 정적 빌드 |
| UI | React 19 + TypeScript | 타입 안전한 상호작용 로직 |
| 스타일 | Tailwind CSS 4 | 빌드 시 사용분만 포함 (CSS ~5KB gzip) |
| 상태 | Zustand 5 + persist | localStorage 저장/복원이 미들웨어 한 줄 |
| 사운드 | Web Audio API 합성 | 샘플 파일 0개 — 오실레이터+필터로 피아노 톤 합성 |

전체 번들 ~80KB gzip, 서버·외부 API 없음 (완전 오프라인 동작).

## 폴더 구조

```
src/
  audio/engine.ts        # Web Audio 피아노 신디사이저
  music/notes.ts         # 음이름 ↔ MIDI 변환, 건반 레이아웃 유틸
  data/curriculum.ts     # 20챕터 학습 내용 + 연습문제 정의 (콘텐츠는 여기만 수정)
  store/progress.ts      # 학습기록 (zustand + localStorage)
  components/
    Piano.tsx            # 클릭 가능한 건반 (하이라이트/선택/에러 상태)
    ExerciseCard.tsx      # 연습문제 판정 로직 (chord/sequence/progression)
    DemoChords.tsx        # 데모 재생 버튼 + 건반
    ChapterView.tsx       # 챕터 본문 렌더링
    Sidebar.tsx           # 블록/챕터 내비게이션 + 진행률
    FreePlay.tsx          # 자유 연주 모드
```
