import React, { useState, useEffect, useCallback } from 'react';
import PlayerCard from './PlayerCard';
import TeamList from './TeamList';

const TIMER_DURATION = 15;

const AuctionDashboard = ({ players, teams, setPlayers, setTeams }) => {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [biddingTeamId, setBiddingTeamId] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATION);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIncrement, setSelectedIncrement] = useState(10); // Default 10L
  
  const currentPlayer = players[currentPlayerIndex];

  const nextPlayer = useCallback(() => {
    setBiddingTeamId(null);
    setTimeLeft(TIMER_DURATION);
    setSelectedIncrement(10); // Reset increment to default
    if (currentPlayerIndex < players.length - 1) {
      setCurrentPlayerIndex(prev => prev + 1);
    }
  }, [currentPlayerIndex, players.length]);

  const markUnsold = useCallback(() => {
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex].status = 'unsold';
    setPlayers(updatedPlayers);
    setTimeout(nextPlayer, 2000);
  }, [players, currentPlayerIndex, setPlayers, nextPlayer]);

  useEffect(() => {
    let interval;
    if (timeLeft > 0 && !isPaused && currentPlayer?.status === 'available') {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && currentPlayer?.status === 'available') {
      if (biddingTeamId) {
        sellPlayer();
      } else {
        markUnsold();
      }
    }
    return () => clearInterval(interval);
  }, [timeLeft, isPaused, currentPlayer, biddingTeamId]);

  const handleBid = (teamId) => {
    if (currentPlayer.status !== 'available') return;
    
    // Reset timer on bid
    setTimeLeft(TIMER_DURATION);
    setBiddingTeamId(teamId);
    
    const updatedPlayers = [...players];
    const currentPrice = updatedPlayers[currentPlayerIndex].currentBid || updatedPlayers[currentPlayerIndex].basePrice;
    updatedPlayers[currentPlayerIndex].currentBid = currentPrice + selectedIncrement;
    setPlayers(updatedPlayers);
  };

  const sellPlayer = () => {
    if (!biddingTeamId || currentPlayer.status !== 'available') return;

    const finalPrice = currentPlayer.currentBid || currentPlayer.basePrice;
    
    // Update Teams
    const updatedTeams = teams.map(team => {
      if (team.id === biddingTeamId) {
        return {
          ...team,
          budget: team.budget - finalPrice,
          players: [...team.players, currentPlayer.id]
        };
      }
      return team;
    });
    setTeams(updatedTeams);

    // Update Player Status
    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex].status = 'sold';
    updatedPlayers[currentPlayerIndex].teamId = biddingTeamId;
    setPlayers(updatedPlayers);

    // Feedback then move to next
    setTimeout(nextPlayer, 2000);
  };

  const isTeamDisabled = (team) => {
    const nextBidAmount = (currentPlayer.currentBid || currentPlayer.basePrice) + selectedIncrement;
    return currentPlayer.status !== 'available' || nextBidAmount > team.budget || team.players.length >= 25;
  };

  const increments = [
    { label: '5L', value: 5 },
    { label: '10L', value: 10 },
    { label: '20L', value: 20 },
    { label: '50L', value: 50 },
    { label: '1 CR', value: 100 }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: '2rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ position: 'relative' }}>
          <PlayerCard player={currentPlayer} onBid={() => {}} />
          
          {/* Status Overlays */}
          {currentPlayer.status === 'sold' && (
            <div className="glass-card" style={{ 
              position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', 
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10 
            }}>
              <h2 style={{ fontSize: '5rem', color: 'var(--accent-gold)', margin: 0 }}>SOLD</h2>
              <p style={{ fontSize: '1.5rem', fontWeight: 600 }}>to {biddingTeamId}</p>
            </div>
          )}
          
          {currentPlayer.status === 'unsold' && (
            <div className="glass-card" style={{ 
              position: 'absolute', inset: 0, background: 'rgba(50,0,0,0.8)', 
              display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', zIndex: 10 
            }}>
              <h2 style={{ fontSize: '5rem', color: '#ff4d4d', margin: 0 }}>UNSOLD</h2>
            </div>
          )}

          {/* Timer Overlay */}
          {currentPlayer.status === 'available' && (
            <div style={{ 
              position: 'absolute', top: '20px', right: '20px', 
              width: '60px', height: '60px', borderRadius: '50%', 
              background: timeLeft < 5 ? '#ff4d4d' : 'var(--accent-blue)',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              fontSize: '1.5rem', fontWeight: 800, border: '4px solid rgba(255,255,255,0.2)'
            }}>
              {timeLeft}
            </div>
          )}
        </div>
        
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
            {increments.map(inc => (
              <button 
                key={inc.value} 
                onClick={() => setSelectedIncrement(inc.value)}
                className={selectedIncrement === inc.value ? 'btn-gold' : 'btn-primary'}
                style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', opacity: selectedIncrement === inc.value ? 1 : 0.6 }}
              >
                +{inc.label}
              </button>
            ))}
          </div>
          
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', marginBottom: '1rem', textTransform: 'uppercase' }}>Teams Bidding</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 2fr)', gap: '1rem' }}>
            {teams.map(team => (
              <button 
                key={team.id} 
                className={`btn-gold ${biddingTeamId === team.id ? 'active' : ''}`}
                style={{ 
                  padding: '0.8rem', 
                  fontSize: '0.9rem',
                  border: biddingTeamId === team.id ? '2px solid white' : 'none',
                  opacity: isTeamDisabled(team) ? 0.4 : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '5px'
                }}
                disabled={isTeamDisabled(team)}
                onClick={() => handleBid(team.id)}
              >
                <img src={team.logo} alt={team.id} style={{ width: '25px', height: '25px', objectFit: 'contain' }} />
                <span>{team.id}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>CURRENTLY BIDDING</p>
            <p style={{ fontWeight: 600 }}>{currentPlayerIndex + 1} of {players.length}</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={() => setIsPaused(!isPaused)}>
              {isPaused ? 'RESUME' : 'PAUSE'}
            </button>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem' }} onClick={nextPlayer} disabled={currentPlayer.status === 'sold'}>SKIP</button>
            <button className="btn-gold" style={{ padding: '0.5rem 1rem' }} onClick={sellPlayer} disabled={!biddingTeamId || currentPlayer.status !== 'available'}>SOLD</button>
          </div>
        </div>
      </div>
      
      <TeamList teams={teams} />
    </div>
  );
};

export default AuctionDashboard;
