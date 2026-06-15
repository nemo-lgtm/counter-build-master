import ItemBox from "./ItemBox.jsx";

// 카운터 아이템(결과) → 조합 재료 슬롯 → 각 재료의 하위 재료(확장 트리).
// 플레이어는 보기에서 '재료(직접 컴포넌트)'를 골라 슬롯을 채운다.
export default function CombineRow({ question, placed, reveal }) {
  const { target, tiles } = question;
  const tree = target.tree || [];

  // 배치된 재료를 트리 분기 순서에 맞춰 채움 표시
  const placedComps = placed.map((i) => tiles[i].c);
  const pool = [...placedComps];
  const branchFilled = tree.map((b) => {
    const idx = pool.indexOf(b.id);
    if (idx >= 0) { pool.splice(idx, 1); return true; }
    return false;
  });

  return (
    <div className="counter-build">
      {/* 결과: 카운터 아이템 */}
      <div className={"goal-row" + (reveal?.ok ? " done" : "")}>
        <ItemBox id={target.id} className="goal-box" alt={target.name} />
        <div className="goal-info">
          <span className="goal-tag">Counter Item</span>
          <span className="goal-name">{target.name}</span>
        </div>
      </div>

      {/* 결과 → 슬롯 연결 브래킷 (중앙 줄기 → 가로 막대 → 각 슬롯 드롭) */}
      <div className="tree-connector" style={{ "--n": tree.length }}>
        <span className="tc-stem" />
        {tree.length > 1 && <span className="tc-bar" />}
        <div className="tc-drops">
          {tree.map((_, i) => <span key={i} className="tc-drop" />)}
        </div>
      </div>

      {/* 재료 슬롯 + 하위 재료(확장) */}
      <div className="comp-cols">
        {tree.map((b, k) => (
          <div className="comp-col" key={k}>
            <ItemBox
              id={b.id}
              empty={!branchFilled[k]}
              className={"comp-slot" + (branchFilled[k] ? " filled" : "")}
              alt={b.name}
              title={b.name}
            />
            {b.leaves.length > 0 && (
              <>
                <div className="leaf-stem" />
                <div className="leaf-row">
                  {b.leaves.map((l, j) => (
                    <ItemBox key={j} id={l.id} className="leaf-box" alt={l.name} title={l.name} />
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
