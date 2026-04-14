import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1 className="title">Hello World!</h1>
        <button 
          className="button"
          onClick={() => window.location.href = 'https://lhca.or.kr'}
        >
          가축위생방역본부
        </button>
      </header>
    </div>
  );
}

export default App;