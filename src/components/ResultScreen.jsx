import { useState } from "react";
import RankingTable from "./RankingTable.jsx";
import TierEmblem from "./TierEmblem.jsx";
import { addEntry } from "../lib/ranking.js";

// 피그마 game result 화면 그대로: Match Result · Score · 엠블럼 · tier ·
// (등록 전) nick name + Submit / (등록 후) ranking · Back to Start · Retry
export default function ResultScreen({ result, onRetry, onHome }) {
  const { score, round, tier } = result;
  const [ranking, setRanking] = useState([]);
  const [meId, setMeId] = useState(null);
  const [name, setName] = useState("");
  const registered = meId !== null;

  const register = () => {
    const finalName = name.trim() || "Unknown";
    const { list, entry } = addEntry({ name: finalName, score, round, tier });
    setRanking(list);
    setMeId(entry.id);
  };

  return (
    <div className="result">
      <p className="result-title">Match Result</p>

      <div className="score-label">Score</div>
      <div className="score-big">{score.toLocaleString()}</div>

      <TierEmblem tier={tier} />
      <div className="tier-name">{tier.en}</div>

      {!registered ? (
        <div className="namerow">
          <input
            maxLength={10}
            placeholder="nick name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && register()}
          />
          <button className="btn" onClick={register}>Submit</button>
        </div>
      ) : (
        <RankingTable ranking={ranking} meId={meId} />
      )}

      <div className="again-btns">
        <button className="btn" onClick={onHome}>Back to Start</button>
        <button className="btn ghost" onClick={onRetry}>Retry</button>
      </div>
    </div>
  );
}
