import { useState } from 'react';
import fundsData from './data.json';
import './App.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFunds = fundsData.filter(fund =>
    fund.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h1>Allfunds Demo Dashboard</h1>
        <p className="subtitle">Discover and manage premium funds</p>
      </header>

      <main className="dashboard-main">
        <div className="search-container">
          <input
            className="search-input"
            type="text"
            placeholder="Search for funds..."
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="funds-grid">
          {filteredFunds.map(fund => (
            <div className="fund-card" key={fund.id}>
              <div className="fund-card-header">
                <h2>{fund.name}</h2>
                <span className={`risk-badge risk-${fund.risk.toLowerCase()}`}>
                  {fund.risk}
                </span>
              </div>
              <div className="fund-card-body">
                <div className="stat-group">
                  <span className="stat-label">ESG Score</span>
                  <span className="stat-value">{fund.esg_score}</span>
                </div>
              </div>
            </div>
          ))}
          {filteredFunds.length === 0 && (
            <div className="no-results">No funds found matching your search.</div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;