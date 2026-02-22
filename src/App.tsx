import { useState } from 'react';
import fundsData from './data.json';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFunds = fundsData.filter(fund =>
    fund.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>Allfunds Demo Dashboard</h1>
      <input
        type="text"
        placeholder="Search funds..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <ul>
        {filteredFunds.map(fund => (
          <li key={fund.id}>{fund.name} - Risk: {fund.risk}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;