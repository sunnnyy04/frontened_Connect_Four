import React from "react";

interface Props {
  board: number[][];
  onMove: (col: number) => void;
}

const Board: React.FC<Props> = ({ board, onMove }) => {
  return (
    <div className="board-wrap" role="grid" aria-label="Connect four board">
      {board.map((row, rIdx) => (
        <div key={rIdx} className="board-row" role="row">
          {row.map((cell, cIdx) => (
            <button
              key={cIdx}
              type="button"
              onClick={() => onMove(cIdx)}
              className="board-cell"
              role="gridcell"
              aria-label={`Column ${cIdx + 1}, row ${rIdx + 1}`}
            >
              <span
                className={`token ${
                  cell === 1 ? "token-player-one" : cell === 2 ? "token-player-two" : "token-empty"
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