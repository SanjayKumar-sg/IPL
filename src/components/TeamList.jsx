import React from 'react';

const TeamList = ({ teams }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', height: '100%' }}>
      <h4 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', color: 'var(--accent-gold)' }}>TEAM STATUS</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {teams.map(team => (
          <div key={team.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '0.8rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <img src={team.logo} alt={team.id} style={{ width: '30px', height: '30px', objectFit: 'contain' }} />
              <div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>{team.id}</p>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{team.players.length}/25 Players</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-light)' }}>₹{team.budget} L</p>
              <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>REMAINING</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamList;
