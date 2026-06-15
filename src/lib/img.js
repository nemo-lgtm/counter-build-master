// 아이콘 이미지 경로 + CDN 폴백 (로컬 에셋 우선).
import { VERSION } from "../game/engine.js";

const CDN = `https://ddragon.leagueoflegends.com/cdn/${VERSION}/img`;

export const assetSrc = (kind, id) =>
  `${import.meta.env.BASE_URL}assets/${kind}/${id}.png`;

// 로컬 누락 시 1회 ddragon CDN으로 폴백.
export const onImgError = (kind, id) => (e) => {
  const img = e.currentTarget;
  if (img.dataset.fb) return;
  img.dataset.fb = "1";
  img.src = `${CDN}/${kind}/${id}.png`;
};
