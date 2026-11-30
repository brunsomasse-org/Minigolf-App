import { useState } from 'react';
import { Score } from '../types';

interface Props {
  playerId: string;
  playerName: string;
  playerColor: string;
  currentScore: Score;
  hole: number;
  onScore: (score: Score) => void;
}

const SCORE_LABELS: Record<number, string> = {
  1: '1 coup',
  2: '2 coups',
  3: '3 coups',
  4: '4 coups',
  5: '5 coups',
  6: '6 coups',
  7: 'Max (7)',
};

export default function ScorePad({ playerName, playerColor, currentScore, onScore }: Props) {
  const [flash, setFlash] = useState<number | null>(null);

  const handleScore = (s: number) => {
    setFlash(s);
    onScore(s as Score);
    setTimeout(() => setFlash(null), 420);
  };

  return (
    <div className="score-pad">
      <div className="score-pad-header">
        <div className="player-chip" style={{ borderColor: playerColor }}>
          <div className="player-avatar" style={{ background: playerColor }}>
            {playerName.charAt(0).toUpperCase()}
          </div>
          <span className="player-chip-name">{playerName}</span>
        </div>
        {currentScore !== null && (
          <div
            className={`current-score-badge ${currentScore === 1 ? 'is-ace' : ''}`}
            style={{ background: playerColor }}
          >
            {currentScore}
          </div>
        )}
      </div>

      <div className="score-grid" role="group" aria-label="Nombre de coups (1 à 7)">
        {[1, 2, 3, 4, 5, 6, 7].map((s) => {
          const isSelected = currentScore === s;
          const isFlashing = flash === s;
          return (
            <button
              key={s}
              type="button"
              className={`score-btn ${isSelected ? 'selected' : ''} ${isFlashing ? 'flash anim-tap' : ''} ${s === 1 ? 'is-ace-btn' : ''} ${s === 7 ? 'is-max' : ''}`}
              style={isSelected ? { background: playerColor, borderColor: playerColor } : {}}
              onClick={() => handleScore(s)}
            >
              <span className="score-num">{s}</span>
              <span className="score-label">{SCORE_LABELS[s]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
