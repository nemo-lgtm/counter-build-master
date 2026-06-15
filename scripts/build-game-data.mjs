#!/usr/bin/env node
/**
 * build-game-data.mjs
 * 원본 ddragon 데이터(src/data/ddragon-items.json, ddragon-champion.json)에서
 * 게임이 실제 사용하는 큐레이션 데이터(src/data/items.json)를 생성합니다.
 *
 * - 카운터 관계(정답 설계)는 아래 COUNTER / STAGES 테이블에서 직접 관리.
 * - 아이템/챔피언 이름, 조합식(recipe), 2단 트리(tree)는 원본에서 자동 채움.
 *
 * 사용법:  node scripts/build-game-data.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const items = JSON.parse(await readFile(join(ROOT, "src/data/ddragon-items.json"), "utf8")).data;
const champs = JSON.parse(await readFile(join(ROOT, "src/data/ddragon-champion.json"), "utf8")).data;
const { version } = JSON.parse(await readFile(join(ROOT, "src/data/version.json"), "utf8"));

// ─────────────────────────────────────────────────────────────
// 카운터 아이템 (카테고리별). ids = 완성 아이템 ID
// ─────────────────────────────────────────────────────────────
const COUNTER = {
  mr:    { label: "Magic Resist",      reason: "Counter AP burst with magic resist.",          ids: ["3102", "3065", "4401", "3156"] },
  armor: { label: "Armor",             reason: "Counter AD & crit with armor and slows.",       ids: ["3075", "3143", "3110", "3190"] },
  heal:  { label: "Grievous Wounds",   reason: "Counter healing & lifesteal with grievous wounds.", ids: ["3123", "3165", "3076"] },
  tank:  { label: "Armor Penetration", reason: "Melt tanks with penetration and % damage.",     ids: ["6694", "3135", "3036"] },
  burst: { label: "Survivability",     reason: "Survive assassin burst with defensive items.",  ids: ["3157", "3026", "3053"] },
};

// 스테이지: [champKey, lane, role, 정답카테고리, 보기제외카테고리[], 상대빌드 아이템ID[]]
const STAGES = [
  ["Veigar",     "mid",     "Mid · AP Burst",       "mr",    ["burst"],          ["3089", "6655", "4645", "3135"]],
  ["Yasuo",      "mid",     "Mid · Crit AD",        "armor", ["burst"],          ["3031", "6676", "3046", "3072"]],
  ["Aatrox",     "top",     "Top · Healing Bruiser","heal",  ["armor", "burst"], ["6630", "6333", "3053"]],
  ["DrMundo",    "top",     "Top · HP Tank",        "tank",  [],                 ["3084", "3068", "3065", "3075"]],
  ["Zed",        "mid",     "Mid · AD Assassin",    "burst", ["armor"],          ["6691", "3142", "6694"]],
  ["Soraka",     "support", "Support · Healer",     "heal",  [],                 ["3877", "3222", "3011"]],
  ["Malphite",   "top",     "Top · Armor Tank",     "tank",  [],                 ["3068", "8001", "3076", "3110"]],
  ["Katarina",   "mid",     "Mid · AP Assassin",    "mr",    ["burst"],          ["4645", "6653", "3089"]],
  ["Tryndamere", "top",     "Top · Crit + Lifesteal","armor",["heal", "burst"],  ["3031", "3074", "3046"]],
  ["Volibear",   "jungle",  "Jungle · Tank",        "tank",  [],                 ["6653", "3068", "3084"]],
  ["Samira",     "bot",     "Bot · Lifesteal Crit", "heal",  ["armor", "burst"], ["3031", "3072", "3074"]],
  ["Kassadin",   "mid",     "Mid · AP Hypercarry",  "mr",    ["burst"],          ["3040", "3089", "3157"]],
  ["Fiora",      "top",     "Top · Healing Duelist","heal",  ["armor", "burst"], ["6691", "6333", "3074"]],
  ["Sejuani",    "jungle",  "Jungle · CC Tank",     "tank",  [],                 ["3068", "3075", "3065"]],
  ["Leblanc",    "mid",     "Mid · AP Assassin",    "mr",    ["burst"],          ["6655", "4645", "3089"]],
];

const nm = (id) => items[id]?.name ?? id;
const from = (id) => (items[id]?.from ?? []).filter((f) => items[f]);

const counterItems = {};
for (const [cat, info] of Object.entries(COUNTER)) {
  counterItems[cat] = {
    label: info.label,
    reason: info.reason,
    items: info.ids.map((id) => {
      const recipe = from(id); // 직접 컴포넌트(mids)
      const tree = recipe.map((mid) => ({
        id: mid,
        name: nm(mid),
        leaves: from(mid).map((l) => ({ id: l, name: nm(l) })), // 하위 재료
      }));
      return { id, name: nm(id), recipe, tree };
    }),
  };
}

// 표시에 필요한 모든 재료 id → 이름
const components = {};
for (const cat of Object.values(counterItems))
  for (const it of cat.items) {
    for (const r of it.recipe) components[r] = nm(r);
    for (const b of it.tree) for (const l of b.leaves) components[l.id] = l.name;
  }

const stages = STAGES.map(([key, lane, role, cat, exclude, build]) => ({
  champ: champs[key].name, champKey: key, lane, role, cat, exclude,
  build: build.map((id) => ({ id, name: nm(id) })),
}));

const out = { version, counterItems, components, stages };
await writeFile(join(ROOT, "src/data/items.json"), JSON.stringify(out, null, 2));
const lanes = [...new Set(stages.map((s) => s.lane))];
console.log(`items.json 생성 완료 — 카운터 ${Object.values(counterItems).reduce((a, c) => a + c.items.length, 0)}종, 스테이지 ${stages.length}개, 라인 ${lanes.join("/")}`);
