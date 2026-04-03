import { useState } from 'react';

import './App.css';

function App() {
  const [word, setWord] = useState('');
  const [meaning, setMeaning] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!word) return;
    try {
      setError(null);
      const res = await fetch(`http://localhost:3000/search/${word}`);
      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }
      const data = await res.json();
      setMeaning(data || JSON.stringify(data));
    } catch (err) {
      setError(err.message);
      setMeaning('');
    }
  };

  return (
    <div className="App">
      <h1>Word Meaning Search</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Enter a word"
        />
        <button type="submit">Search</button>
      </form>
      {error && <p className="error">Error: {error}</p>}
      {meaning && (
        <div className="result">
          <h2>Meaning:</h2>
          <p>{meaning}</p>
        </div>
      )}
    </div>
  );
}

export default App;
