// 티어 테이블 — 점수 구간별 아이언→챌린저. 색상·엠블럼(이모지) 포함.
export const TIERS = [
  { min: 0,    name: "아이언",       en: "Iron",        e: "🪨", color: "#6B6B6B" },
  { min: 400,  name: "브론즈",       en: "Bronze",      e: "🥉", color: "#A56A43" },
  { min: 800,  name: "실버",         en: "Silver",      e: "🥈", color: "#9FAEBF" },
  { min: 1200, name: "골드",         en: "Gold",        e: "🥇", color: "#E8B23D" },
  { min: 1600, name: "플래티넘",     en: "Platinum",    e: "💠", color: "#3DD0C5" },
  { min: 2000, name: "에메랄드",     en: "Emerald",     e: "💚", color: "#2EBF6B" },
  { min: 2400, name: "다이아몬드",   en: "Diamond",     e: "💎", color: "#4FA3F7" },
  { min: 2800, name: "마스터",       en: "Master",      e: "🔮", color: "#B25CE8" },
  { min: 3200, name: "그랜드마스터", en: "Grandmaster", e: "🩸", color: "#E84057" },
  { min: 3600, name: "챌린저",       en: "Challenger",  e: "👑", color: "#F0E6D2" },
];

// 점수에 해당하는 티어 (구간 내림차순 매칭)
export const tierOf = (score) => [...TIERS].reverse().find((t) => score >= t.min);

// 다음 티어 (없으면 undefined = 최고 티어)
export const nextTier = (score) => TIERS.find((t) => t.min > score);
