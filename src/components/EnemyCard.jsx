import ItemIcon from "./ItemIcon.jsx";

// 챔피언 이미지 = 배경(402x237). 상대 완성 아이템을 원형으로 오버레이.
const splashUrl = (key) =>
  `https://ddragon.leagueoflegends.com/cdn/img/champion/splash/${key}_0.jpg`;

export default function EnemyCard({ stage }) {
  return (
    <div className="enemy-card">
      <img
        className="splash-img"
        src={splashUrl(stage.champKey)}
        alt={stage.champ}
        onError={(e) => (e.currentTarget.style.opacity = "0")}
      />
      <div className="splash-fade" />
      <div className="splash-meta">
        <div className="enemy-name">{stage.champ}</div>
        <div className="enemy-role">{stage.role}</div>
      </div>
      <div className="enemy-items">
        {stage.build.map((b) => (
          <ItemIcon key={b.id} kind="item" id={b.id} className="ico circle" alt={b.name} title={b.name} />
        ))}
      </div>
    </div>
  );
}
