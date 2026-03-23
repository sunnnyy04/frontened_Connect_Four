import { useState } from "react";
import Board from "./components/Booard";
import Lobby from "./components/Lobby";
import Leaderboard from "./components/Leaderboard";
import { useSocket } from "./hooks/useSocket";
import type { GameState, Player } from "./types/game";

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
  const shellClasses =
    "relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_15%,rgba(241,91,181,0.35),transparent_28%),radial-gradient(circle_at_86%_84%,rgba(0,187,249,0.3),transparent_36%),linear-gradient(160deg,#f8edff_0%,#e3f2fd_45%,#e6fffa_100%)] px-3 pb-7 pt-5 font-[Manrope] text-slate-900 md:px-6 md:pb-10 md:pt-8";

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
      <div className={shellClasses}>
        <div className="pointer-events-none absolute -left-28 -top-24 h-72 w-72 animate-pulse rounded-full bg-[radial-gradient(circle_at_30%_30%,#f15bb5,#9b5de5)] blur-lg" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 animate-pulse rounded-full bg-[radial-gradient(circle_at_70%_40%,#00f5d4,#00bbf9)] blur-lg [animation-delay:500ms]" />
        <Lobby onJoin={handleJoin} />
      </div>
    );
  }

  return (
    <div className={shellClasses}>
      <div className="pointer-events-none absolute -left-28 -top-24 h-72 w-72 animate-pulse rounded-full bg-[radial-gradient(circle_at_30%_30%,#f15bb5,#9b5de5)] blur-lg" />
      <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 animate-pulse rounded-full bg-[radial-gradient(circle_at_70%_40%,#00f5d4,#00bbf9)] blur-lg [animation-delay:500ms]" />

      <header className="relative z-10 mb-6 text-center">
        <h1 className="font-[Bungee] text-[clamp(2rem,6vw,3.7rem)] uppercase tracking-[0.06em] text-white [text-shadow:0_6px_0_#ef476f,0_12px_24px_rgba(41,34,88,0.38)]">
          4 in a Row
        </h1>

        {!isConnected && (
          <p className="mx-auto mt-3.5 w-fit rounded-full bg-gradient-to-br from-[#ffd166] to-[#f9c74f] px-4 py-2.5 text-sm font-bold text-[#4f1f00] shadow-[0_10px_30px_rgba(249,199,79,0.35)]">
            Backend is offline. You are playing in local mode.
          </p>
        )}
      </header>

      <main className="relative z-10 mx-auto grid max-w-[1050px] items-start gap-4 md:gap-6 lg:grid-cols-[1fr_300px]">
        <section className="rounded-3xl bg-white/60 p-3.5 shadow-[0_20px_45px_rgba(25,20,69,0.22),inset_0_0_0_1px_rgba(255,255,255,0.5)] backdrop-blur md:p-5">
          <Board board={game.board} onMove={handleMove} />
        </section>

        <aside className="order-first flex flex-col gap-4 rounded-3xl bg-white/60 p-3.5 shadow-[0_20px_45px_rgba(25,20,69,0.22),inset_0_0_0_1px_rgba(255,255,255,0.5)] backdrop-blur md:p-5 lg:order-none">
          <div className="rounded-2xl bg-gradient-to-br from-[#00f5d4] to-[#00bbf9] p-3.5 text-[#083344] shadow-[0_14px_30px_rgba(0,187,249,0.33)]">
            <h3 className="m-0 text-[0.82rem] uppercase tracking-[0.08em]">Current Turn</h3>
            <p className="mt-2 text-[1.4rem] font-extrabold text-[#042636]">Player {game.turn}</p>
          </div>

          {game.winner !== 0 && (
            <div className="rounded-2xl bg-gradient-to-br from-[#f15bb5] to-[#fee440] p-3.5 text-center text-[1.08rem] font-extrabold text-[#540b0e] shadow-[0_14px_30px_rgba(241,91,181,0.36)]">
              Player {game.winner} wins
            </div>
          )}

          <Leaderboard />
        </aside>
      </main>
    </div>
  );
}

export default App;