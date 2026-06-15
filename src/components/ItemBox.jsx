import { assetSrc, onImgError } from "../lib/img.js";

// 아이템 아이콘 + item_box.svg 골드 프레임 (LoL 아이템 박스 스타일).
const FRAME = `${import.meta.env.BASE_URL}item_box.svg`;

export default function ItemBox({ id, className = "", alt = "", title, empty = false }) {
  return (
    <div className={"item-box " + className} title={title}>
      {empty ? (
        <span className="ib-empty">?</span>
      ) : (
        <img className="ib-img" src={assetSrc("item", id)} alt={alt} onError={onImgError("item", id)} />
      )}
      <img className="ib-frame" src={FRAME} alt="" aria-hidden="true" />
    </div>
  );
}
