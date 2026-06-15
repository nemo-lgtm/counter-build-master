import { START_TIME } from "../game/engine.js";

export default function TimerBar({ time }) {
  const pct = Math.min(100, (time / START_TIME) * 100);
  const cls = "timerbar" + (time <= 5 ? " danger" : time <= 12 ? " warn" : "");
  return (
    <>
      <div className="timerwrap">
        <div className={cls} style={{ width: pct + "%" }} />
      </div>
      <div className="timertext">Time left <b>{time.toFixed(1)}</b>s</div>
    </>
  );
}
