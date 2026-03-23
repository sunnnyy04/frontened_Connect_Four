import { useState } from "react";
import Board from "./components/Booard";
import Lobby from "./components/Lobby";
import Leaderboard from "./components/Leaderboard";
import { useSocket } from "./hooks/useSocket";
import type { GameState, Player } from "./types/game";
import "./App.css";

const ROWS = 6;
const COLS = 7;

const createEmptyBoard = () =>
  Array.from({ length: ROWS }, () => Array(COLS).fill(0));

const createInitialGame = (): GameState => ({
  board: createEmptyBoard(),
  turn: 1,
  winner: 0,
});

const countInDirection = (
  board: number[][],
  row: number,
  col: number,
  deltaRow: number,
  deltaCol: number,
  player: Player,
) => {
  let count = 0;
  let r = row + deltaRow;
  let c = col + deltaCol;

  while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
    count += 1;
    r += deltaRow;
    c += deltaCol;
  }

  return count;
};

const hasConnectFour = (
  board: number[][],
  row: number,
  col: number,
  player: Player,
) => {
  const directions: Array<[number, number]> = [
    [1, 0],
    [0, 1],
    [1, 1],
    [1, -1],
  ];

  return directions.some(([dr, dc]) => {
    const forward = countInDirection(board, row, col, dr, dc, player);
    const backward = countInDirection(board, row, col, -dr, -dc, player);
    return 1 + forward + backward >= 4;
  });
};

const isBoardFull = (board: number[][]) =>
  board.every((row) => row.every((cell) => cell !== 0));

const applyLocalMove = (current: GameState, col: number): GameState => {
  if (col < 0 || col >= COLS || current.winner !== 0) {
    return current;
  }

  const board = current.board.map((row) => [...row]);
  let targetRow = -1;

  for (let row = ROWS - 1; row >= 0; row -= 1) {
    if (board[row][col] === 0) {
      targetRow = row;
      break;
    }
  }

  if (targetRow === -1) {
    return current;
  }

  const player = current.turn;
  board[targetRow][col] = player;

  const winner = hasConnectFour(board, targetRow, col, player) ? player : 0;
  const nextTurn = winner !== 0 || isBoardFull(board) ? current.turn : player === 1 ? 2 : 1;

  return {
    board,
    turn: nextTurn,
    winner,
  };
};

function App() {
  const [game, setGame] = useState<GameState>(createInitialGame);
  const [joined, setJoined] = useState(false);

  const { send, isConnected } = useSocket((data) => {
    if (data.type === "update") {
      setGame(data);
    }
  });

  const handleJoin = (name: string) => {
    setGame(createInitialGame());
    send({ type: "join", username: name });
    setJoined(true);
  };

  const handleMove = (col: number) => {
    if (isConnected) {
      send({ type: "move", column: col });
      return;
    }

    setGame((current) => applyLocalMove(current, col));
  };

  if (!joined) {
    return (
      <div className="app-shell">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <Lobby onJoin={handleJoin} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <header className="app-header">
        <h1 className="title">4 in a Row</h1>

        {!isConnected && (
          <p className="status-pill">Backend is offline. You are playing in local mode.</p>
        )}
      </header>

      <main className="game-layout">
        <section className="panel board-panel">
          <Board board={game.board} onMove={handleMove} />
        </section>

        <aside className="panel side-panel">
          <div className="status-card">
            <h3 className="status-title">Current Turn</h3>
            <p className="status-value">Player {game.turn}</p>
          </div>

          {game.winner !== 0 && (
            <div className="winner-banner">Player {game.winner} wins</div>
          )}

          <Leaderboard />
        </aside>
      </main>
    </div>
  );
}

export default App;