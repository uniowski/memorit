import { create, type StoreApi } from "zustand";
import { Store, CardProps, memoritStatsItem } from "./types/types";
import config from "./config.json";
import { triggerHaptic, triggerSuccessHaptic } from "./utils/haptics";

const shuffleArray = <T,>(array: T[]): T[] => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const getRandomEmojis = (
  emojiData: string[],
  numberOfEmojis: number
) => {
  const shuffledEmojis = shuffleArray([...emojiData]);
  return shuffledEmojis.slice(0, numberOfEmojis);
};

const generateCardsData = (
  emojiData: string[],
  numberOfPairs: number
) => {
  const randomEmojis = getRandomEmojis(emojiData, numberOfPairs);
  const cards: CardProps[] = randomEmojis.flatMap((content) => [
    {
      content,
      pair: "one",
      isMatched: false,
      isFrontFaced: false,
    },
    {
      content,
      pair: "two",
      isMatched: false,
      isFrontFaced: false,
    },
  ]);
  return shuffleArray(cards);
};

let intervalId: number = 0;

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
  cardsData: generateCardsData(config.emojis, config.levels[0].value),
  revealedCards: [],
  memoritStats: [],
  level: config.levels[0].value,
  moves: 0,
  misses: 0,
  hits: 0,
  seconds: 0,
  minutes: 0,
  isRunning: false,
  isPlayable: true,
  hasSavedStats: false,
  handleCover: (content: string, pairId: string) => {
    const state = get();
    const revealedCards = state.revealedCards;

    if (revealedCards.length === 2) {
      triggerHaptic();
      const updatedCardsData = state.cardsData.map((card) => ({
        ...card,
        isFrontFaced: card.content === content && card.pair === pairId,
      }));

      return set({ cardsData: updatedCardsData, revealedCards: [content] });
    }

    const updatedRevealedCards = [...revealedCards, content];
    const isMatch =
      updatedRevealedCards.length === 2 &&
      updatedRevealedCards[0] === updatedRevealedCards[1];
    if (isMatch) {
      triggerSuccessHaptic();
    } else {
      triggerHaptic();
    }

    const updatedCardsData = state.cardsData.map((card) => {
      if (isMatch && card.content === updatedRevealedCards[0]) {
        return { ...card, isMatched: true };
      }
      if (card.pair === pairId && card.content === content) {
        return { ...card, isFrontFaced: true };
      }
      return card;
    });

    const updatedMoves =
      updatedRevealedCards.length === 2 ? state.moves + 1 : state.moves;
    const updatedMisses =
      updatedRevealedCards.length === 2 &&
      updatedRevealedCards[0] !== updatedRevealedCards[1]
        ? state.misses + 1
        : state.misses;
    const updatedHits =
      updatedRevealedCards.length === 2 &&
      updatedRevealedCards[0] === updatedRevealedCards[1]
        ? state.hits + 1
        : state.hits;

    set({
      cardsData: updatedCardsData,
      revealedCards: updatedRevealedCards,
      moves: updatedMoves,
      misses: updatedMisses,
      hits: updatedHits,
    });

    if (updatedMoves === 1 && !state.isRunning) {
      startTimer(set, get);
    }

    if (updatedHits === state.level) {
      stopTimer(set);
    }
  },
  setLevel: (newLevel: number) => {
    stopTimer(set);
    set({
      level: newLevel,
      cardsData: generateCardsData(config.emojis, newLevel),
      revealedCards: [],
      moves: 0,
      misses: 0,
      hits: 0,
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
    const statsArray: memoritStatsItem[] = existingStats
      ? JSON.parse(existingStats)
      : [];

    localStorage.setItem(
      "myMemoritStats",
      JSON.stringify([...statsArray, newStats])
    );
    set({ hasSavedStats: true });
  },
}));

export { useStore };
