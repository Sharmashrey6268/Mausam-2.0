import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';

function App() {
  const [unit, setUnit] = useState('C');

  const toggleUnit = () => setUnit(prev => prev === 'C' ? 'F' : 'C');

  return (
    <div className="min-h-screen bg-night font-body">
      <Navbar unit={unit} onToggleUnit={toggleUnit} />
      <Home unit={unit} />
    </div>
  );
}

export default App;
