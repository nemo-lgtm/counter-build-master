import ItemBox from "./ItemBox.jsx";
import { COMP_NAME } from "../game/engine.js";

// 재료 보기 그리드 (item_box 프레임). 정답 재료→슬롯 채움, 오답 재료→비활성화.
export default function OptionsGrid({ question, placed, used, locked, onSelect }) {
  const { tiles } = question;

  const tileClass = (i) => {
    if (placed.includes(i)) return " correct";
    if (used.includes(i)) return " wrongpick dim";
    return "";
  };

  return (
    <div className="options">
      {tiles.map((t, i) => {
        const disabled = locked || placed.includes(i) || used.includes(i);
        return (
          <button
            key={i}
            className={"opt" + tileClass(i)}
            disabled={disabled}
            onClick={() => onSelect(i)}
          >
            <ItemBox id={t.c} className="opt-box" alt={COMP_NAME[t.c] || t.c} />
            <div className="nm">{COMP_NAME[t.c] || t.c}</div>
          </button>
        );
      })}
    </div>
  );
}
