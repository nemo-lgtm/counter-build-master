import TimerBar from "./TimerBar.jsx";
import EnemyCard from "./EnemyCard.jsx";
import CombineRow from "./CombineRow.jsx";
import OptionsGrid from "./OptionsGrid.jsx";

export default function GameScreen({ state, onSelect }) {
  const { time, round, score, question, placed, used, locked, reveal, pop } = state;
  if (!question) return null;

  return (
    <div className="game">
      <div className="hud">
        <div className="stat">Round<b>{round}</b></div>
        <div className="stat">Score<b>{score.toLocaleString()}</b></div>
      </div>

      <TimerBar time={time} />
      {pop && (
        <div className="float-pop" key={pop.key} style={{ color: pop.color, top: 92 }}>
          {pop.text}
        </div>
      )}

      <EnemyCard stage={question.stage} />

      <CombineRow question={question} placed={placed} reveal={reveal} />

      <div className="pick-caption">Pick the <em>items</em> to build your counter item.</div>

      <OptionsGrid
        question={question}
        placed={placed}
        used={used}
        locked={locked}
        onSelect={onSelect}
      />
    </div>
  );
}
