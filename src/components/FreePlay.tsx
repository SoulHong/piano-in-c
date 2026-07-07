import { Piano } from './Piano'

export function FreePlay() {
  return (
    <div className="mx-auto max-w-5xl space-y-4 pb-16">
      <header>
        <h2 className="text-2xl font-bold text-zinc-900">자유 연주</h2>
        <p className="mt-1 text-zinc-500">
          배운 셸 보이싱, 클러스터, 텐션을 마음껏 실험하세요. C 메이저 랩의 규칙: 흰 건반은 안전 지대, 검은 건반은
          향신료 — 그리고 어떤 음이든 반음만 옮기면 해결됩니다.
        </p>
      </header>
      <Piano from="C2" to="C7" onKeyDown={() => {}} />
      <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600">
        <p className="font-semibold text-zinc-800">빠른 참조</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>가이드 톤: Cmaj7 = E·B / Dm7 = F·C / G7 = B·F</li>
          <li>왼손 셸: 루트 + 7음 (예: C3+B3), F3 아래에서는 3도 금지</li>
          <li>컬러: 9음 = D, #11 = F#, 13음 = A (C 기준)</li>
          <li>즉흥 3계층: ① 코드 톤 → ② 자연 확장음 → ③ 크로매틱 (80% : 20%)</li>
        </ul>
      </div>
    </div>
  )
}
