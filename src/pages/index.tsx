import React, { useState } from 'react';
import Board, { Player } from '../components/Board';
import Dice from '../components/Dice';

// Classic mapping (ladders -> higher number, snakes -> lower number)
const SPECIAL: Record<number, number> = {
  2: 38,
  7: 14,
  8: 31,
  15: 26,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  78: 98,
  87: 94,
  16: 6,
  46: 25,
  49: 11,
  62: 19,
  64: 60,
  74: 53,
  89: 68,
  92: 88,
  95: 75,
  99: 80,
};

export default function Home() {
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Player 1', pos: 0, color: 'bg-red-500' },
    { id: 2, name: 'Player 2', pos: 0, color: 'bg-yellow-400' },
  ]);

  const [current, setCurrent] = useState<number>(0); // index of players
  const [dice, setDice] = useState<number | null>(null);
  const [rolling, setRolling] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [winner, setWinner] = useState<number | null>(null);

  function addLog(txt: string) {
    setLogs((p) => [txt, ...p].slice(0, 40));
  }

  function restart() {
    setPlayers((p) => p.map((x) => ({ ...x, pos: 0 })));
    setCurrent(0);
    setDice(null);
    setLogs([]);
    setWinner(null);
  }

  function roll() {
    if (rolling || winner) return;
    setRolling(true);
    const val = Math.floor(Math.random() * 6) + 1;
    // little delay to show animation
    setTimeout(() => {
      setDice(val);
      performMove(val);
      setRolling(false);
    }, 450);
  }

  function performMove(val: number) {
    const curPlayer = players[current];
    addLog(`${curPlayer.name} rolled ${val}`);

    let target = curPlayer.pos + val;
    if (target > 100) {
      addLog(`${curPlayer.name} needs an exact roll to reach 100. Turn passes.`);
      setCurrent((c) => (c + 1) % players.length);
      return;
    }

    let landed = target;
    if (SPECIAL[target] !== undefined) {
      landed = SPECIAL[target];
      if (landed > target) addLog(`${curPlayer.name} climbed a ladder to ${landed}!`);
      else addLog(`${curPlayer.name} bitten by a snake and fell to ${landed}.`);
    } else {
      addLog(`${curPlayer.name} moved to ${landed}.`);
    }

    setPlayers((prev) => prev.map((p) => (p.id === curPlayer.id ? { ...p, pos: landed } : p)));

    if (landed === 100) {
      addLog(`${curPlayer.name} wins the game 🎉`);
      setWinner(curPlayer.id);
      return;
    }

    setCurrent((c) => (c + 1) % players.length);
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 flex justify-center">
          <Board players={players} special={SPECIAL} />
        </div>

        <div className="space-y-4">
          <div className="bg-white p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-2">Controls</h2>
            <p className="text-sm text-gray-600 mb-2">
              Current: <span className="font-semibold">{players[current].name}</span>
            </p>

            <Dice value={dice} onRoll={roll} disabled={rolling || !!winner} rolling={rolling} />

            <div className="mt-3 flex gap-2">
              <button onClick={restart} className="px-3 py-2 bg-gray-200 rounded">
                Restart
              </button>
              <button
                onClick={() => setDice(null)}
                className="px-3 py-2 bg-gray-200 rounded"
                title="Clear dice display"
              >
                Clear Dice
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">Players</h3>
            <ul className="mt-2 space-y-2">
              {players.map((p) => (
                <li key={p.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full ${p.color} border-2 border-white`} />
                    <div>
                      <div className="font-medium">{p.name}</div>
                      <div className="text-sm text-gray-500">Position: {p.pos}</div>
                    </div>
                  </div>
                  {winner === p.id && <div className="text-green-600 font-semibold">Winner</div>}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-4 rounded shadow h-48 overflow-auto">
            <h3 className="font-semibold">Game Log</h3>
            <div className="mt-2 space-y-1 text-sm">
              {logs.length === 0 ? <div className="text-gray-500">No moves yet.</div> : logs.map((l, i) => <div key={i}>{l}</div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}