// 실제 LoL 랭크 엠블럼 (public/assets/emblems/<tier>.png)
export default function TierEmblem({ tier }) {
  const file = (tier.en || "iron").toLowerCase();
  return (
    <div className="tier-emblem">
      <img src={`${import.meta.env.BASE_URL}assets/emblems/${file}.png`} alt={tier.en} />
    </div>
  );
}
