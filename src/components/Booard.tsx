import React from "react";

interface Props {
  board: number[][];
  onMove: (col: number) => void;
}

const Board: React.FC<Props> = ({ board, onMove }) => {
  return (
    <div
      className="grid gap-1.5 rounded-[20px] bg-gradient-to-b from-[#2ec4ff] to-[#0077b6] p-2.5 shadow-[inset_0_-10px_18px_rgba(1,44,88,0.35),0_20px_30px_rgba(0,92,149,0.28)] md:gap-2 md:p-3.5"
      role="grid"
      aria-label="Connect four board"
    >
      {board.map((row, rIdx) => (
        <div key={rIdx} className="flex gap-1.5 md:gap-2" role="row">
          {row.map((cell, cIdx) => (
            <button
              key={cIdx}
              type="button"
              onClick={() => onMove(cIdx)}
              className="grid aspect-square w-[min(70px,11vw)] place-items-center rounded-[14px] border-0 bg-[rgba(2,48,103,0.38)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-3 focus-visible:outline-[#fee440] focus-visible:outline-offset-1 md:rounded-[18px]"
              role="gridcell"
              aria-label={`Column ${cIdx + 1}, row ${rIdx + 1}`}
            >
              <span
                className={`h-4/5 w-4/5 rounded-full shadow-[inset_0_-5px_8px_rgba(0,0,0,0.2)] ${
                  cell === 1
                    ? "bg-[radial-gradient(circle_at_35%_35%,#ff8fab,#ef476f)]"
                    : cell === 2
                      ? "bg-[radial-gradient(circle_at_35%_35%,#fff08a,#ffd166)]"
                      : "bg-[radial-gradient(circle_at_30%_30%,#f6fbff,#d6ecff)]"
                }`}
              />
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Board;