export type Player = 1 | 2;

export interface GameState {
  board: number[][];
  turn: Player;
  winner: number;
}