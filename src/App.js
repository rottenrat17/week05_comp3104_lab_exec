import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>COMP3104 Lab 05</h1>
        <p>React SPA Demo</p>
        <p>Learning DevOps with React</p>
        
        <div style={{ marginTop: '30px' }}>
          <p>Click counter: {count}</p>
          <button 
            onClick={() => setCount(count + 1)}
            style={{
              padding: '10px 20px',
              fontSize: '16px',
              backgroundColor: '#61dafb',
              color: '#282c34',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Click me
          </button>
        </div>
      </header>
    </div>
  );
}

export default App;
