import { create, type StoreApi } from "zustand";
import { Store, memoritStatsItem } from "./types/types";
import config from "./config.json";
import { triggerHaptic, triggerSuccessHaptic } from "./utils/haptics";
import { MemoryGame } from "./models/MemoryGame";

let intervalId: number = 0;

const game = new MemoryGame(config.emojis, config.levels[0].value);

const startTimer = (
  set: StoreApi<Store>["setState"],
  get: StoreApi<Store>["getState"]
) => {
  if (!get().isRunning) {
    set({ isRunning: true });
    intervalId = setInterval(() => {
      set((state) => {
        if (state.seconds === 59) {
          return { minutes: state.minutes + 1, seconds: 0 };
        }
        return { seconds: state.seconds + 1 };
      });
    }, 1000);
  }
};

const stopTimer = (set: StoreApi<Store>["setState"]) => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = 0;
    set({ isRunning: false, isPlayable: false });
  }
};

const useStore = create<Store>((set, get) => ({
  ...game.getSnapshot(),
  memoritStats: [],
  seconds: 0,
  minutes: 0,
  isRunning: false,
  isPlayable: true,
  hasSavedStats: false,
  handleCover: (content: string, pairId: string) => {
    const state = get();
    const { outcome, state: gameState } = game.selectCard(content, pairId);

    if (outcome === "match") {
      triggerSuccessHaptic();
    } else {
      triggerHaptic();
    }

    set(gameState);

    if (outcome === "replace") return;

    if (gameState.moves === 1 && !state.isRunning) {
      startTimer(set, get);
    }

    if (gameState.hits === gameState.level) {
      stopTimer(set);
    }
  },
  setLevel: (newLevel: number) => {
    stopTimer(set);
    game.reset(newLevel);
    set({
      ...game.getSnapshot(),
      seconds: 0,
      minutes: 0,
      isRunning: false,
      isPlayable: true,
      hasSavedStats: false,
    });
  },
  setMemoritStats: (memoritStats: memoritStatsItem[]) => {
    set({
      memoritStats,
    });
  },
  saveGameStats: () => {
    const state = get();
    if (state.isPlayable || state.hasSavedStats) return;

    const newStats: memoritStatsItem = {
      level: state.level,
      moves: state.moves,
      misses: state.misses,
      hits: state.hits,
      seconds: state.seconds,
      minutes: state.minutes,
      date: new Date().toISOString().split("T")[0],
    };
    const existingStats = localStorage.getItem("myMemoritStats");
    let statsArray: memoritStatsItem[] = [];

    if (existingStats) {
      try {
        const parsedStats: unknown = JSON.parse(existingStats);
        if (Array.isArray(parsedStats)) {
          statsArray = parsedStats;
        } else {
          console.error(
            "Nieprawidłowy format statystyk; zapis zostanie zastąpiony."
          );
        }
      } catch (error) {
        console.error(
          "Błąd podczas parsowania statystyk; zapis zostanie zastąpiony:",
          error
        );
      }
    }

    localStorage.setItem(
      "myMemoritStats",
      JSON.stringify([...statsArray, newStats])
    );
    set({ hasSavedStats: true });
  },
}));

export { useStore };
