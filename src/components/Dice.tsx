import React from 'react';

interface DiceProps {
  value: number | null;
  onRoll: () => void;
  disabled?: boolean;
  rolling?: boolean;
}

const faces: Record<number, string> = {
  1: '⚀',
  2: '⚁',
  3: '⚂',
  4: '⚃',
  5: '⚄',
  6: '⚅',
};

const Dice: React.FC<DiceProps> = ({ value, onRoll, disabled, rolling }) => {
  return (
    <div className="flex flex-col items-center space-y-3">
      <div
        className={`w-24 h-24 rounded-lg flex items-center justify-center text-4xl shadow-md bg-white ${
          rolling ? 'animate-pulse' : ''
        }`}
        aria-hidden
      >
        {value ? faces[value] : '🎲'}
      </div>

      <button
        onClick={onRoll}
        disabled={!!disabled}
        className={`px-4 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed ${
          disabled ? 'bg-gray-300 text-gray-700' : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Roll
      </button>
    </div>
  );
};

export default Dice;
