import { useState } from 'react';
import { useTournament } from '../store/tournament';
import { Player } from '../types';

const PLAYER_COLORS = [
  '#E8112D',
  '#006B3C',
  '#0284C7',
  '#D97706',
  '#7C3AED',
  '#DB2777',
  '#0D9488',
  '#4F46E5',
];

export default function SetupScreen() {
  const { dispatch } = useTournament();
  const [name, setName] = useState('Tournoi UMB');
  const [players, setPlayers] = useState<{ id: string; name: string; color: string }[]>([
    { id: '1', name: 'Joueur 1', color: PLAYER_COLORS[0] },
    { id: '2', name: 'Joueur 2', color: PLAYER_COLORS[1] },
  ]);

  const applyPreset = (count: number) => {
    const clamped = Math.max(1, Math.min(8, count));
    setPlayers(
      Array.from({ length: clamped }, (_, idx) => ({
        id: players[idx]?.id ?? String(Date.now() + idx),
        name: players[idx]?.name?.trim() ? players[idx].name : `Joueur ${idx + 1}`,
        color: PLAYER_COLORS[idx % PLAYER_COLORS.length],
      }))
    );
  };

  const addPlayer = () => {
    if (players.length >= 8) return;
    const nextIndex = players.length;
    setPlayers([
      ...players,
      {
        id: String(Date.now() + nextIndex),
        name: `Joueur ${nextIndex + 1}`,
        color: PLAYER_COLORS[nextIndex % PLAYER_COLORS.length],
      },
    ]);
  };

  const updatePlayer = (id: string, val: string) => {
    setPlayers(players.map((p) => (p.id === id ? { ...p, name: val } : p)));
  };

  const removePlayer = (id: string) => {
    if (players.length <= 1) return;
    setPlayers(players.filter((p) => p.id !== id));
  };

  const movePlayer = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= players.length) return;
    const copy = [...players];
    const [picked] = copy.splice(index, 1);
    copy.splice(target, 0, picked);
    setPlayers(copy.map((p, idx) => ({ ...p, color: PLAYER_COLORS[idx % PLAYER_COLORS.length] })));
  };

  const canStart = players.some((p) => p.name.trim().length > 0);

  const startTournament = () => {
    if (!canStart) return;
    const cleanPlayers: Player[] = players
      .filter((p) => p.name.trim().length > 0)
      .map((p, i) => ({
        id: p.id,
        name: p.name.trim(),
        color: PLAYER_COLORS[i % PLAYER_COLORS.length],
      }));

    dispatch({
      type: 'CREATE_TOURNAMENT',
      payload: {
        name: name.trim() || 'Tournoi UMB',
        players: cleanPlayers,
      },
    });
  };

  return (
    <div className="setup-screen anim-fade-in">
      <div className="setup-header">
        <button
          type="button"
          className="back-btn"
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'home' })}
        >
          ← Retour
        </button>
        <h2 className="setup-title">Nouvelle partie</h2>
      </div>

      <div className="setup-body">
        <div className="field-group">
          <label className="field-label" htmlFor="tournament-name">
            Nom du tournoi
          </label>
          <input
            id="tournament-name"
            className="field-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Tournoi UMB Cotonou"
          />
        </div>

        <div className="field-group">
          <div className="field-label-row">
            <span className="field-label">Joueurs ({players.length}/8)</span>
            <div className="preset-pills" role="group" aria-label="Formats rapides">
              {[
                { count: 1, label: 'Solo' },
                { count: 2, label: 'Duo' },
                { count: 4, label: 'Quatuor' },
              ].map((preset) => (
                <button
                  key={preset.count}
                  type="button"
                  className={`preset-pill ${players.length === preset.count ? 'active' : ''}`}
                  onClick={() => applyPreset(preset.count)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="players-list">
            {players.map((p, idx) => (
              <div key={p.id} className="player-row anim-pop-in">
                <span className="tee-badge">#{idx + 1}</span>
                <span className="player-color-dot" style={{ background: p.color }} />
                <input
                  className="field-input player-input"
                  type="text"
                  value={p.name}
                  onChange={(e) => updatePlayer(p.id, e.target.value)}
                  placeholder={`Joueur ${idx + 1}`}
                />
                <div className="tee-controls">
                  <button
                    type="button"
                    className="order-btn"
                    onClick={() => movePlayer(idx, -1)}
                    disabled={idx === 0}
                    aria-label={`Monter ${p.name}`}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="order-btn"
                    onClick={() => movePlayer(idx, 1)}
                    disabled={idx === players.length - 1}
                    aria-label={`Descendre ${p.name}`}
                  >
                    ↓
                  </button>
                </div>
                {players.length > 1 && (
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removePlayer(p.id)}
                    aria-label={`Retirer ${p.name}`}
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          {players.length < 8 && (
            <button type="button" className="add-player-btn" onClick={addPlayer}>
              + Ajouter un joueur
            </button>
          )}
        </div>
      </div>

      <div className="setup-footer">
        <button
          type="button"
          className={`btn-primary ${!canStart ? 'disabled' : ''}`}
          disabled={!canStart}
          onClick={startTournament}
        >
          <span className="btn-icon">⛳</span>
          Commencer · 18 trous
        </button>
      </div>
    </div>
  );
}
