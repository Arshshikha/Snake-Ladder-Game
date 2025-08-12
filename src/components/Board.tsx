import React from 'react';

export type Player = { id: number; name: string; pos: number; color: string };

interface BoardProps {
  players: Player[];
  special: Record<number, number>; // snake/ladder mapping
  onClickSquare?: (n: number) => void;
}

const Board: React.FC<BoardProps> = ({ players, special, onClickSquare }) => {
  // Build rows bottom-to-top with alternating direction
  const rows: number[][] = [];
  for (let r = 0; r < 10; r++) {
    const rowStart = r * 10 + 1;
    let rowNums = Array.from({ length: 10 }, (_, i) => rowStart + i);
    if (r % 2 === 1) rowNums = rowNums.reverse();
    rows.push(rowNums);
  }

  const renderRows = rows.slice().reverse(); // render top-to-bottom

  return (
    <div className="w-full max-w-[640px] mx-auto">
      <div className="grid grid-rows-10 gap-0 select-none shadow-sm rounded overflow-hidden">
        {renderRows.map((row, ri) => (
          <div key={ri} className="grid grid-cols-10">
            {row.map((num) => {
              const occupants = players.filter((p) => p.pos === num);
              const specialTo = special[num];
              const isLadder = specialTo !== undefined && specialTo > num;
              const isSnake = specialTo !== undefined && specialTo < num;

              return (
                <div
                  key={num}
                  onClick={() => onClickSquare?.(num)}
                  className="border border-gray-200 h-16 md:h-20 flex flex-col p-1 text-xs bg-white"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-semibold">{num}</span>
                    {isLadder && (
                      <span className="text-green-600 text-sm" title={`Ladder to ${specialTo}`}>
                        🪜
                      </span>
                    )}
                    {isSnake && (
                      <span className="text-red-600 text-sm" title={`Snake to ${specialTo}`}>
                        🐍
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 mt-auto">
                    {occupants.map((p) => (
                      <div
                        key={p.id}
                        className={`w-4 h-4 rounded-full ${p.color} border-2 border-white`}
                        title={p.name}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Board;