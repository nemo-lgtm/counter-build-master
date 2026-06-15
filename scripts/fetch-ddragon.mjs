#!/usr/bin/env node
/**
 * fetch-ddragon.mjs
 * Riot Data Dragon에서 최신 패치의 아이템/챔피언 데이터와 아이콘을 내려받아
 *   - public/assets/item/<id>.png
 *   - public/assets/champion/<key>.png
 *   - src/data/ddragon-items.json   (전체 아이템 원본)
 *   - src/data/ddragon-champion.json(전체 챔피언 원본)
 * 으로 저장합니다.
 *
 * 사용법:  node scripts/fetch-ddragon.mjs [언어코드]
 *   예)   node scripts/fetch-ddragon.mjs ko_KR
 *
 * 패치가 바뀌면 이 스크립트만 다시 돌리면 데이터가 갱신됩니다.
 * 게임이 실제로 쓰는 큐레이션 데이터(src/data/items.json)는
 *   node scripts/build-game-data.mjs 로 다시 생성하세요.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LANG = process.argv[2] || "ko_KR";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CDN = "https://ddragon.leagueoflegends.com";

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
async function download(url, dest) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  await mkdir(dirname(dest), { recursive: true });
  await pipeline(r.body, createWriteStream(dest));
}

const versions = await getJSON(`${CDN}/api/versions.json`);
const VER = versions[0];
console.log(`최신 패치: ${VER} / 언어: ${LANG}`);

const itemData = await getJSON(`${CDN}/cdn/${VER}/data/${LANG}/item.json`);
const champData = await getJSON(`${CDN}/cdn/${VER}/data/${LANG}/champion.json`);

await mkdir(join(ROOT, "src/data"), { recursive: true });
await writeFile(join(ROOT, "src/data/ddragon-items.json"), JSON.stringify(itemData));
await writeFile(join(ROOT, "src/data/ddragon-champion.json"), JSON.stringify(champData));
console.log(`아이템 ${Object.keys(itemData.data).length}개, 챔피언 ${Object.keys(champData.data).length}개 원본 저장 완료`);

// 아이콘 다운로드 (구매 가능한 아이템 + 전체 챔피언)
const itemIds = Object.entries(itemData.data)
  .filter(([, it]) => it.gold?.purchasable !== false)
  .map(([id]) => id);
const champKeys = Object.values(champData.data).map((c) => c.id);

let ok = 0, fail = 0;
async function pool(tasks, n = 16) {
  const q = [...tasks];
  await Promise.all(Array.from({ length: n }, async () => {
    while (q.length) {
      const t = q.shift();
      try { await t(); ok++; } catch { fail++; }
    }
  }));
}
await pool(itemIds.map((id) => () =>
  download(`${CDN}/cdn/${VER}/img/item/${id}.png`, join(ROOT, "public/assets/item", `${id}.png`))));
await pool(champKeys.map((k) => () =>
  download(`${CDN}/cdn/${VER}/img/champion/${k}.png`, join(ROOT, "public/assets/champion", `${k}.png`))));

console.log(`아이콘 다운로드 완료: 성공 ${ok}, 실패 ${fail}`);
console.log(`버전 기록: src/data/version.json`);
await writeFile(join(ROOT, "src/data/version.json"), JSON.stringify({ version: VER, lang: LANG }, null, 2));
