import { useTournament } from '../store/tournament';

export default function HomeScreen() {
  const { state, dispatch } = useTournament();
  const tournament = state.tournament;

  return (
    <div className="home-screen">
      <div className="home-hero">
        <div className="umb-badge">UMB</div>
        <h1 className="home-title">Minigolf<br />Scorecard</h1>
        <p className="home-sub">Union des Minigolfeurs du Bénin</p>
        <div className="home-rules-strip" aria-label="Règles de comptage">
          <span>18 trous</span>
          <span className="rules-sep">•</span>
          <span>1 à 7 coups max</span>
          <span className="rules-sep">•</span>
          <span>Plus bas score</span>
        </div>
      </div>

      <div className="home-actions">
        {tournament?.status === 'active' && (
          <button
            className="btn-primary"
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'scorecard' })}
          >
            <span className="btn-icon">▶</span>
            Reprendre la partie (Trou {tournament.currentHole})
          </button>
        )}
        {tournament?.status === 'finished' && (
          <button
            className="btn-secondary"
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'leaderboard' })}
          >
            Voir le classement — {tournament.name}
          </button>
        )}
        <button
          className={tournament ? 'btn-outline' : 'btn-primary'}
          onClick={() => dispatch({ type: 'SET_VIEW', payload: 'setup' })}
        >
          <span className="btn-icon">⛳</span>
          Nouvelle partie
        </button>
        <p className="home-note">Saisie rapide par trou · Jusqu&apos;à 8 joueurs</p>
      </div>

      <div className="home-footer">
        <span>Cotonou, Bénin</span>
        <span className="dot">·</span>
        <span>Stroke-play minigolf</span>
      </div>
    </div>
  );
}
