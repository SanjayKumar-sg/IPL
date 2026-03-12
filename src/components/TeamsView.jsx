import React from 'react';

const TeamsView = ({ teams, players }) => {
  return (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Team <span className="premium-gradient-text">Squads & Finances</span></h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
        {teams.map(team => {
          const teamPlayers = players.filter(p => p.teamId === team.id);
          return (
            <div key={team.id} className="glass-card" style={{ padding: '1.5rem', background: 'var(--bg-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                <img src={team.logo} alt={team.name} style={{ width: '50px', height: '50px', objectFit: 'contain' }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{team.name}</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Budget: ₹{team.budget} L</p>
                </div>
              </div>
              
              <div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.8rem', color: 'var(--accent-gold)' }}>SQUAD ({teamPlayers.length}/25)</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {teamPlayers.length > 0 ? teamPlayers.map(p => (
                    <div key={p.id} style={{ fontSize: '0.75rem', padding: '4px 10px', background: 'var(--bg-tertiary)', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>
                      {p.name} (₹{p.currentBid}L)
                    </div>
                  )) : (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>No players bought yet</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TeamsView;
