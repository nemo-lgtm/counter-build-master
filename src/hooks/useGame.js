import { useRef, useReducer, useEffect, useCallback } from "react";
import {
  STAGES, START_TIME, TICK, WRONG_PENALTY, MAX_TIME,
  buildQuestion, timeGain, scoreFor, shuffle,
} from "../game/engine.js";
import { tierOf } from "../game/tiers.js";

// 게임 엔진 상태훅 — 카운터 아이템(결과)을 보여주고, 보기에서 그 재료를 골라
// 슬롯을 채우는 방식. 재료를 클릭하는 즉시 정답/오답 판정.
export function useGame(onGameOver) {
  const g = useRef(null);
  const timer = useRef(null);
  const timeouts = useRef([]);
  const [, force] = useReducer((x) => x + 1, 0);
  const onOver = useRef(onGameOver);
  onOver.current = onGameOver;

  const clearTimers = useCallback(() => {
    if (timer.current) { clearInterval(timer.current); timer.current = null; }
    timeouts.current.forEach(clearTimeout);
    timeouts.current = [];
  }, []);
  const later = useCallback((fn, ms) => {
    timeouts.current.push(setTimeout(fn, ms));
  }, []);

  // 선택한 라인의 스테이지만 (라인 없으면 전체)
  const stagesFor = (lane) =>
    lane ? STAGES.filter((s) => s.lane === lane) : STAGES;

  const nextQuestion = useCallback(() => {
    const s = g.current;
    if (s.deckIdx >= s.deck.length) { s.deck = shuffle(stagesFor(s.lane)); s.deckIdx = 0; }
    const stage = s.deck[s.deckIdx++];
    s.question = buildQuestion(stage);
    s.placed = [];     // 슬롯에 배치된 타일 인덱스(정답 재료)
    s.used = [];       // 오답으로 비활성화된 타일 인덱스
    s.locked = false;
    s.reveal = null;   // 라운드 완성 시 결과
    s.qStart = Date.now();
    force();
  }, []);

  const endGame = useCallback(() => {
    clearTimers();
    const s = g.current;
    if (!s) return;
    s.locked = true;
    s.active = false;
    force();
    onOver.current?.({
      score: s.score, round: s.round, bestCombo: s.bestCombo, tier: tierOf(s.score),
    });
  }, [clearTimers]);

  // 남은(아직 배치 안 된) 재료 multiset
  const remainingCount = (s, comp) => {
    const need = {};
    s.question.target.recipe.forEach((c) => (need[c] = (need[c] || 0) + 1));
    s.placed.forEach((idx) => {
      const c = s.question.tiles[idx].c;
      need[c] = (need[c] || 0) - 1;
    });
    return need[comp] || 0;
  };

  const selectTile = useCallback((i) => {
    const s = g.current;
    if (!s || s.locked) return;
    if (s.placed.includes(i) || s.used.includes(i)) return;

    const comp = s.question.tiles[i].c;

    if (remainingCount(s, comp) > 0) {
      // 정답 재료 → 슬롯 채움
      s.placed.push(i);
      if (s.placed.length === s.question.need) {
        // 카운터 아이템 완성
        s.locked = true;
        const reactionSec = (Date.now() - s.qStart) / 1000;
        const { gain, speedGain } = timeGain(reactionSec, s.round);
        s.time = Math.min(MAX_TIME, s.time + gain);
        s.combo += 1;
        s.bestCombo = Math.max(s.bestCombo, s.combo);
        s.score += scoreFor(speedGain, s.combo);
        s.reveal = { ok: true };
        s.pop = { text: `+${gain.toFixed(1)}s`, color: "var(--gold-bright)", key: Date.now() };
        force();
        later(() => { s.round += 1; nextQuestion(); }, 1000);
      } else {
        force();
      }
    } else {
      // 오답 재료 → 시간 차감, 콤보 리셋, 타일 비활성화
      s.time = Math.max(0, s.time - WRONG_PENALTY);
      s.combo = 0;
      s.used.push(i);
      s.pop = { text: `-${WRONG_PENALTY}s`, color: "var(--red)", key: Date.now() };
      force();
      if (s.time <= 0) endGame();
    }
  }, [later, endGame, nextQuestion]);

  const start = useCallback((lane = null) => {
    clearTimers();
    g.current = {
      active: true, lane, time: START_TIME, round: 1, score: 0, combo: 0, bestCombo: 0,
      deck: shuffle(stagesFor(lane)), deckIdx: 0, question: null, placed: [], used: [],
      locked: false, reveal: null, qStart: 0, pop: null,
    };
    nextQuestion();
    timer.current = setInterval(() => {
      const s = g.current;
      if (!s || s.locked) return;
      s.time = Math.max(0, s.time - TICK / 1000);
      if (s.time <= 0) { force(); endGame(); return; }
      force();
    }, TICK);
    force();
  }, [clearTimers, nextQuestion, endGame]);

  useEffect(() => clearTimers, [clearTimers]);

  return { state: g.current, start, selectTile };
}
