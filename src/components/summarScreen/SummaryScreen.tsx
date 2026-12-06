import { useEffect } from "react";
import { useStore } from "../../store";
import "./SummaryScreen.scss";
import GameStats from "../gameStats/GameStats";

const SummaryScreen = () => {
  const level = useStore((store) => store.level);
  const setLevel = useStore((store) => store.setLevel);
  const saveGameStats = useStore((store) => store.saveGameStats);

  useEffect(() => {
    saveGameStats();
  }, [saveGameStats]);

  return (
    <div className="summary-screen">
      <h1 className="game-over">Game Over</h1>
      <button
        className="btn-replay"
        onClick={() => {
          setLevel(level);
        }}
      >
        Play Again
      </button>
      <GameStats />
    </div>
  );
};

export default SummaryScreen;
