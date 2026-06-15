import { assetSrc, onImgError } from "../lib/img.js";

// 아이콘 프레임(.ico) + 라이엇 아이콘. kind: "item" | "champion".
export default function ItemIcon({ kind, id, className = "ico", alt = "", title }) {
  return (
    <div className={className} title={title}>
      <img src={assetSrc(kind, id)} alt={alt} onError={onImgError(kind, id)} />
    </div>
  );
}
