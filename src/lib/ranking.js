// 랭킹 localStorage 영속화 — 상위 10명 유지.
const KEY = "cbm.ranking.v1";
const MAX = 10;

export function loadRanking() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function save(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* 저장 실패(용량/프라이빗 모드)는 무시 */
  }
}

// 새 기록 추가 → 정렬·상위 10 컷 후 저장. { list, entry } 반환.
export function addEntry({ name, score, round, tier }) {
  const entry = { id: Date.now(), name, score, round, tier };
  const list = [...loadRanking(), entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX);
  save(list);
  return { list, entry };
}
