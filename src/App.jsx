import { useState, useCallback } from "react";
import StartScreen from "./components/StartScreen.jsx";
import GameScreen from "./components/GameScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import { useGame } from "./hooks/useGame.js";

export default function App() {
  const [screen, setScreen] = useState("start"); // start | game | result
  const [result, setResult] = useState(null);
  const [lane, setLane] = useState(null);

  const onGameOver = useCallback((payload) => {
    setResult(payload);
    setScreen("result");
  }, []);

  const game = useGame(onGameOver);

  const startGame = useCallback((chosenLane) => {
    const l = chosenLane ?? lane;
    setLane(l);
    game.start(l);
    setScreen("game");
  }, [game, lane]);

  return (
    <div className="app">
      {screen === "start" && <StartScreen onStart={startGame} />}
      {screen === "game" && game.state && (
        <GameScreen state={game.state} onSelect={game.selectTile} />
      )}
      {screen === "result" && result && (
        <ResultScreen
          result={result}
          onRetry={startGame}
          onHome={() => setScreen("start")}
        />
      )}
    </div>
  );
}
