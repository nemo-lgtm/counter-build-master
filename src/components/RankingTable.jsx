export default function RankingTable({ ranking, meId }) {
  if (!ranking.length) {
    return <div className="rank-empty">No records yet. Be the first challenger!</div>;
  }
  return (
    <div className="ranking">
      {ranking.map((r, i) => (
        <div className={"rank-row" + (r.id === meId ? " me" : "")} key={r.id}>
          <div className="pos">{i + 1}</div>
          <div className="who">{r.name}</div>
          <div className="tier-mini" style={{ color: r.tier.color }}>{r.tier.en || r.tier.name}</div>
          <div className="pts">{r.score.toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
