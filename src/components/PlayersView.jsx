import React from 'react';

const PlayersView = ({ players }) => {
  return (
    <div className="glass-card" style={{ padding: '2rem' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Player <span className="premium-gradient-text">Auction Status</span></h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {players.map(player => (
          <div key={player.id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', background: 'var(--bg-secondary)' }}>
            <img src={player.image} alt={player.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-gold)' }} />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0 }}>{player.name}</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{player.role}</p>
              <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ 
                  fontSize: '0.7rem', 
                  padding: '2px 8px', 
                  borderRadius: '10px', 
                  background: player.status === 'sold' ? 'rgba(74, 222, 128, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                  color: player.status === 'sold' ? '#4ade80' : 'var(--text-muted)'
                }}>
                  {player.status.toUpperCase()}
                </span>
                <span style={{ fontWeight: 700, color: 'var(--accent-gold)' }}>₹{player.currentBid || player.basePrice} L</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayersView;
