import type { CardProps } from "../types/types";
import { shuffleArray } from "../utils/shuffleArray";

export type MemoryGameState = {
  cardsData: CardProps[];
  revealedCards: string[];
  level: number;
  moves: number;
  misses: number;
  hits: number;
};

export type CardSelectionOutcome = "first" | "match" | "miss" | "replace";

export class MemoryGame {
  private cardsData: CardProps[];
  private revealedCards: string[] = [];
  private moves = 0;
  private misses = 0;
  private hits = 0;

  constructor(
    private readonly emojis: string[],
    private level: number
  ) {
    this.cardsData = this.createCards(level);
  }

  getSnapshot(): MemoryGameState {
    return {
      cardsData: this.cardsData.map((card) => ({ ...card })),
      revealedCards: [...this.revealedCards],
      level: this.level,
      moves: this.moves,
      misses: this.misses,
      hits: this.hits,
    };
  }

  selectCard(
    content: string,
    pairId: string
  ): { outcome: CardSelectionOutcome; state: MemoryGameState } {
    if (this.revealedCards.length === 2) {
      this.cardsData = this.cardsData.map((card) => ({
        ...card,
        isFrontFaced: card.content === content && card.pair === pairId,
      }));
      this.revealedCards = [content];
      return { outcome: "replace", state: this.getSnapshot() };
    }

    this.revealedCards = [...this.revealedCards, content];
    const isPair =
      this.revealedCards.length === 2 &&
      this.revealedCards[0] === this.revealedCards[1];

    this.cardsData = this.cardsData.map((card) => {
      if (isPair && card.content === this.revealedCards[0]) {
        return { ...card, isMatched: true };
      }
      if (card.pair === pairId && card.content === content) {
        return { ...card, isFrontFaced: true };
      }
      return card;
    });

    let outcome: CardSelectionOutcome = "first";
    if (this.revealedCards.length === 2) {
      this.moves++;
      if (isPair) {
        this.hits++;
        outcome = "match";
      } else {
        this.misses++;
        outcome = "miss";
      }
    }

    return { outcome, state: this.getSnapshot() };
  }

  reset(level: number): void {
    this.level = level;
    this.cardsData = this.createCards(level);
    this.revealedCards = [];
    this.moves = 0;
    this.misses = 0;
    this.hits = 0;
  }

  private createCards(numberOfPairs: number): CardProps[] {
    const selectedEmojis = shuffleArray([...this.emojis]).slice(
      0,
      numberOfPairs
    );
    const cards = selectedEmojis.flatMap((content) => [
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
  }
}
