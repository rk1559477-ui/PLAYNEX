import './style.css';

const games = [
  ['🧠', 'Brain Quiz', 'Test your knowledge', 'QUIZ'],
  ['⚡', 'Quick Math', 'Beat the clock', 'BRAIN'],
  ['🧩', 'Memory Match', 'Train your memory', 'PUZZLE'],
  ['🎯', 'Reaction Rush', 'Test your speed', 'ARCADE'],
  ['🔤', 'Word Puzzle', 'Find hidden words', 'PUZZLE'],
  ['🏆', 'Daily Challenge', 'New challenge every day', 'CHALLENGE']
];

document.querySelector('#app').innerHTML = `
<header>
  <div class="brand"><span class="logo">P</span><span>PLAY<span class="purple">NEX</span></span></div>
  <button class="profile">👤</button>
</header>

<main>
  <section class="welcome">
    <p class="eyebrow">WELCOME TO PLAYNEX</p>
    <h1>Ready to <span>Play?</span></h1>
    <p>Play more. Level up. Have fun.</p>
    <div class="stats">
      <div>🪙 <b>0</b><small>Coins</small></div>
      <div>🔥 <b>0</b><small>Streak</small></div>
      <div>🏆 <b>0</b><small>Wins</small></div>
    </div>
  </section>

  <section class="featured">
    <div>
      <span class="tag">FEATURED GAME</span>
      <h2>Quiz Arena</h2>
      <p>Challenge your brain and beat your best score.</p>
      <button class="play" onclick="alert('Quiz Arena coming soon!')">PLAY NOW →</button>
    </div>
    <div class="trophy">🏆</div>
  </section>

  <section class="games-section">
    <div class="section-title">
      <div><h2>Explore Games</h2><p>Choose your next adventure</p></div>
      <span>ALL GAMES</span>
    </div>
    <div class="game-grid">
      ${games.map((g,i)=>`
        <button class="game-card" onclick="alert('${g[1]} coming soon!')">
          <span class="game-icon">${g[0]}</span>
          <span class="game-name">${g[1]}</span>
          <span class="game-desc">${g[2]}</span>
          <span class="game-type">${g[3]}</span>
        </button>
      `).join('')}
    </div>
  </section>
</main>

<nav class="bottom-nav">
  <a class="active">⌂<small>Home</small></a>
  <a>🎮<small>Games</small></a>
  <a>🏆<small>Rank</small></a>
  <a>👤<small>Profile</small></a>
</nav>
`;
