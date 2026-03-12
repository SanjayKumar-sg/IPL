import React from 'react';

const PlayerCard = ({ player, onBid }) => {
  if (!player) return <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>No Player in Auction</div>;

  return (
    <div className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <div style={{ position: 'relative' }}>
        <img 
          src={player.image} 
          alt={player.name} 
          style={{ width: '250px', height: '250px', objectFit: 'cover', borderRadius: '12px', border: '2px solid var(--accent-gold)' }}
        />
        <div style={{ 
          position: 'absolute', 
          bottom: '10px', 
          left: '10px', 
          background: 'var(--accent-gold)', 
          color: '#000', 
          padding: '4px 12px', 
          borderRadius: '4px', 
          fontWeight: 700 
        }}>
          {player.role}
        </div>
      </div>
      
      <div style={{ flex: 1, textAlign: 'left' }}>
        <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{player.name}</h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Base Price: <span style={{ color: 'var(--accent-gold)', fontWeight: 600 }}>₹{player.basePrice} L</span></p>
        
        <div style={{ background: 'var(--bg-secondary)', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Bid</p>
          <p style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--accent-gold)' }}>₹{player.currentBid || player.basePrice} L</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
          <span style={{ width: '8px', height: '8px', background: player.status === 'available' ? '#4ade80' : '#f87171', borderRadius: '50%' }}></span>
          <span style={{ fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase' }}>{player.status}</span>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
