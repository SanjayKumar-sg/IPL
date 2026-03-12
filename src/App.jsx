import { useState } from 'react'
import AuctionDashboard from './components/AuctionDashboard'
import PlayersView from './components/PlayersView'
import TeamsView from './components/TeamsView'
import playersData from './data/players.json'
import teamsData from './data/teams.json'

function App() {
  const [view, setView] = useState('home');
  const [players, setPlayers] = useState(playersData);
  const [teams, setTeams] = useState(teamsData);

  const updatePlayers = (newPlayers) => setPlayers(newPlayers);
  const updateTeams = (newTeams) => setTeams(newTeams);

  return (
    <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ padding: '1.5rem 1rem', borderBottom: '1px solid var(--glass-border)', background: 'rgba(10, 14, 27, 0.8)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="premium-gradient-text" style={{ fontSize: '2rem', margin: 0, cursor: 'pointer' }} onClick={() => setView('home')}>IPL AUCTION 2026</h1>
          <nav>
            <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
              <li><button onClick={() => setView('auction')} style={{ background: 'none', fontWeight: 600, color: view === 'auction' ? 'var(--accent-gold)' : 'var(--text-secondary)' }}>Auction</button></li>
              <li><button onClick={() => setView('players')} style={{ background: 'none', fontWeight: 600, color: view === 'players' ? 'var(--accent-gold)' : 'var(--text-secondary)' }}>Players List</button></li>
              <li><button onClick={() => setView('teams')} style={{ background: 'none', fontWeight: 600, color: view === 'teams' ? 'var(--accent-gold)' : 'var(--text-secondary)' }}>Teams Squad</button></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container" style={{ flex: 1, padding: '2rem 0' }}>
        {view === 'home' && (
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '4rem auto' }}>
            <h2 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.2 }}>
              The Ultimate Cricket <span className="premium-gradient-text">Auction Simulation</span>
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
              Build your dream squad, manage your budget, and dominate the league. Experience the thrill of the IPL auction like never before.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
              <button className="btn-gold" onClick={() => setView('auction')}>Start Auction</button>
              <button className="btn-primary" onClick={() => setView('players')}>View Players</button>
            </div>
          </div>
        )}

        {view === 'auction' && (
          <AuctionDashboard 
            players={players} 
            teams={teams} 
            setPlayers={updatePlayers} 
            setTeams={updateTeams} 
          />
        )}
        
        {view === 'players' && <PlayersView players={players} />}
        {view === 'teams' && <TeamsView teams={teams} players={players} />}
      </main>

      <footer style={{ padding: '2rem 1rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-muted)' }}>
        <p>&copy; 2026 IPL Auction App. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App
