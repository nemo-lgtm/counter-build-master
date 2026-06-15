// 게임 순수 로직 — 질문 생성 / 조합 평가 / 점수·시간 계산.
// 프로토타입 index.html <script>의 로직을 React 비종속 모듈로 추출.
import data from "../data/items.json";

export const VERSION = data.version;
export const COUNTER = data.counterItems;   // 카테고리별 카운터 아이템(+recipe)
export const COMP_NAME = data.components;    // 재료 id → 이름
export const STAGES = data.stages;           // 스테이지(상대 빌드)

// 타이머/점수 상수
export const START_TIME = 30;
export const TICK = 100;        // ms
export const WRONG_PENALTY = 5; // 오답 시 -5초
export const MAX_TIME = START_TIME + 10;

// ── 유틸 ───────────────────────────────────────────────
export function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const countIn = (a, v) => a.filter((x) => x === v).length;
export function sameMultiset(a, b) {
  if (a.length !== b.length) return false;
  const m = {};
  a.forEach((x) => (m[x] = (m[x] || 0) + 1));
  b.forEach((x) => (m[x] = (m[x] || 0) - 1));
  return Object.values(m).every((v) => v === 0);
}

// ── 질문(라운드) 생성 ──────────────────────────────────
// 스테이지 → 타깃 카운터 아이템 + 재료 타일 풀(정답 재료 + 방해 재료).
export function buildQuestion(stage) {
  const cat = COUNTER[stage.cat];
  const target = pick(cat.items);

  // 금지 카테고리(정답 카테고리 + exclude)의 재료는 방해 후보에서 제외
  const banned = new Set([stage.cat, ...stage.exclude]);
  const bannedComps = new Set();
  banned.forEach((k) =>
    COUNTER[k].items.forEach((it) => it.recipe.forEach((c) => bannedComps.add(c)))
  );
  const pool = [
    ...new Set(
      Object.entries(COUNTER)
        .filter(([k]) => !banned.has(k))
        .flatMap(([, v]) => v.items.flatMap((it) => it.recipe))
    ),
  ].filter((c) => !bannedComps.has(c));

  const need = target.recipe.length;
  const distract = shuffle(pool).slice(0, Math.max(4, 7 - need));
  const tiles = shuffle([
    ...target.recipe.map((c) => ({ c })),
    ...distract.map((c) => ({ c })),
  ]);

  return { stage, target, tiles, need };
}

// ── 시간 회복량 ─────────────────────────────────────────
// 카운터 아이템 완성 시 회복 시간. 라운드가 오를수록 baseGain 감소.
export function timeGain(reactionSec, round) {
  const baseGain = Math.max(3, 8 - (round - 1) * 0.4);
  const speedGain = Math.max(0, 4 - reactionSec * 0.7);
  return { gain: baseGain + speedGain, speedGain };
}

// 정답 점수 계산 (combo는 이번 정답 반영 후 값)
export const scoreFor = (speedGain, combo) =>
  100 + Math.round(speedGain * 25) + combo * 10;
