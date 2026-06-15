import { useState } from "react";
import ItemBox from "./ItemBox.jsx";
import { COUNTER, COMP_NAME, STAGES } from "../game/engine.js";

// 피그마 home 화면 텍스트 그대로 (Inter / Axiforma)
const RULES = [
  ["Read the enemy build.", " Check their items, decide which counters you need."],
  ["Craft it yourself.", " No finished items handed to you—pick the components, complete the recipe."],
  ["Time is life.", " Faster builds = more time back. Higher rounds = less recovery. Wrong combo = -5s."],
  ["Score your tier.", " Iron to Challenger—prove your build IQ."],
];

// Choose Your Lane — 라이엇 포지션 아이콘 (position_btn)
const POS = (k) => `${import.meta.env.BASE_URL}assets/positions/${k}.svg`;
const ALL_LANES = [
  ["top", "TOP"],
  ["jungle", "JGL"],
  ["mid", "MID"],
  ["bot", "BOT"],
  ["support", "SUP"],
];
// 스테이지가 있는 라인만 노출 (없는 라인은 제거)
const STAGE_LANES = new Set(STAGES.map((s) => s.lane));
const LANES = ALL_LANES.filter(([key]) => STAGE_LANES.has(key));

// 조합 시연용 대표 아이템
const demo = COUNTER.mr.items[0];

export default function StartScreen({ onStart }) {
  const [lane, setLane] = useState(LANES[0]?.[0] ?? "mid");

  return (
    <div className="start">
      <h1 className="title">Counter Build Master</h1>
      <p className="subtitle">
        A timer-attack game where you match the right items to counter the enemy champion.
      </p>
      <div className="gold-divider" />

      <div className="featured">
        <ItemBox id={demo.id} className="hero-box" alt={demo.name} />
        <div className="bracket" />
        <div className="recipe-row">
          {demo.recipe.map((c) => (
            <ItemBox key={c} id={c} className="recipe-box" alt={COMP_NAME[c]} title={COMP_NAME[c]} />
          ))}
        </div>
        <div className="demo-caption">
          Combine the components → <b>{demo.name}</b>
        </div>
      </div>

      <div className="panel rules">
        {RULES.map(([b, t], i) => (
          <div className="rule" key={i}>
            <p><b>{b}</b>{t}</p>
          </div>
        ))}
      </div>

      <div className="lane-label">Choose Your Lane</div>
      <div className="lanes">
        {LANES.map(([key, label]) => (
          <div
            className={"lane" + (lane === key ? " on" : "")}
            key={key}
            onClick={() => setLane(key)}
          >
            <div className="ring"><img src={POS(key)} alt={label} /></div>
            <div className="ln">{label}</div>
          </div>
        ))}
      </div>

      <button className="btn" onClick={() => onStart(lane)}>Game Starts</button>
      <div className="credit">
        Data: Riot Data Dragon · Counter Build Master isn't endorsed by Riot Games.
      </div>
    </div>
  );
}
