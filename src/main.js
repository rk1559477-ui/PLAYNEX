import './style.css'

const categories = [
  { id: 'Brain Quiz', icon: '🧠', desc: '8 Quiz Topics', tag: 'QUIZ', subs: ['Science Quiz', 'India GK', 'Space & Universe', 'World History', 'Sports Trivia', 'Tech & Coding', 'Geography', 'Movies & Fun'] },
  { id: 'Quick Math', icon: '⚡', desc: '8 Math Modes', tag: 'BRAIN', subs: ['Addition Rush', 'Subtraction Pro', 'Multiplication', 'Division Master', 'Square Numbers', 'Missing Number', 'True or False', 'Mixed Algebra'] },
  { id: 'Tic Tac Toe', icon: '❌', desc: '8 Battle Modes', tag: 'BOARD', subs: ['Classic 2 Player', 'Vs Smart Bot', 'Speed Blitz', 'Neon Arena', 'Pro Championship', 'Reverse Mode', 'Practice Match', 'Grand Finale'] },
  { id: 'Memory Match', icon: '🧩', desc: '8 Card Themes', tag: 'PUZZLE', subs: ['Space Icons', 'Wild Animals', 'Tasty Fruits', 'Sports Gear', 'Gemstones', 'Weather Symbols', 'Cyber Tech', 'Ocean Life'] },
  { id: 'Reaction Rush', icon: '🎯', desc: '8 Reflex Tests', tag: 'ARCADE', subs: ['Classic Green', 'Neon Flash', 'Turbo Reflex', 'Night Vision', 'Pro Gamer Test', 'Laser Focus', 'Hyper Speed', 'Ultra Instinct'] },
  { id: 'Word Puzzle', icon: '🔤', desc: '8 Word Packs', tag: 'PUZZLE', subs: ['Gaming Words', 'Planets & Space', 'Animals Pack', 'Countries', 'Tech Gadgets', 'Sports Words', 'Nature Pack', 'Superheroes'] },
  { id: 'Daily Challenge', icon: '🏆', desc: '8 Daily Quests', tag: 'CHALLENGE', subs: ['Daily Free Gift', 'Morning Spin', 'Coin Booster', 'Streak Saver', 'Lucky Chest', 'VIP Bonus', 'Weekend Drop', 'Mega Jackpot'] }
];

let coins = Number(localStorage.getItem('pn_coins')) || 0;
let streak = Number(localStorage.getItem('pn_streak')) || 0;
let wins = Number(localStorage.getItem('pn_wins')) || 0;
let soundOn = true;
let activeTab = 'Home';

function playTone(freq, type = 'sine', dur = 0.15) {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch (e) {}
}

function speak(text) {
  if (!soundOn || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 1.05; msg.pitch = 1.1;
  window.speechSynthesis.speak(msg);
}

const sfxClick = () => playTone(520, 'triangle', 0.08);
const sfxWin = () => { playTone(600, 'sine', 0.12); setTimeout(() => playTone(850, 'sine', 0.2), 110); };
const sfxLose = () => playTone(220, 'sawtooth', 0.25);

function saveStats() {
  localStorage.setItem('pn_coins', coins);
  localStorage.setItem('pn_streak', streak);
  localStorage.setItem('pn_wins', wins);
}

function getHeader(titleHtml) {
  return `
    <header>
      <div class="brand"><span class="logo">P</span><span>${titleHtml}</span></div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button id="sound-toggle" style="background:#1e1e2f;border:1px solid #333;color:#fff;padding:6px 10px;border-radius:10px;font-size:16px;">${soundOn ? '🔊' : '🔇'}</button>
        <button class="profile">👤</button>
      </div>
    </header>
  `;
}

function getNav(tab) {
  return `
    <nav class="bottom-nav">
      <a class="${tab === 'Home' ? 'active' : ''}" data-tab="Home">🏠<small>Home</small></a>
      <a class="${tab === 'Games' ? 'active' : ''}" data-tab="Games">🎮<small>Games</small></a>
      <a class="${tab === 'Rank' ? 'active' : ''}" data-tab="Rank">🏆<small>Rank</small></a>
      <a class="${tab === 'Profile' ? 'active' : ''}" data-tab="Profile">👤<small>Profile</small></a>
    </nav>
  `;
}

function bindGlobalEvents() {
  const sndBtn = document.getElementById('sound-toggle');
  if (sndBtn) sndBtn.onclick = () => { soundOn = !soundOn; if (soundOn) speak('Voice enabled'); renderApp(); };
  document.querySelectorAll('.bottom-nav a').forEach(a => { a.onclick = () => { sfxClick(); activeTab = a.dataset.tab; renderApp(); }; });
  const profBtn = document.querySelector('.profile');
  if (profBtn) profBtn.onclick = () => { sfxClick(); activeTab = 'Profile'; renderApp(); };
  document.querySelectorAll('.cat-card').forEach(btn => { btn.onclick = () => { sfxClick(); openSubMenu(btn.dataset.cat); }; });
}

function renderApp() {
  saveStats();
  if (activeTab === 'Home') return renderHome();
  if (activeTab === 'Games') return renderGamesTab();
  if (activeTab === 'Rank') return renderRankTab();
  if (activeTab === 'Profile') return renderProfileTab();
}

function renderHome() {
  document.querySelector('#app').innerHTML = `
    ${getHeader('PLAY<span class="purple">NEX</span>')}
    <main>
      <section class="welcome">
        <p class="eyebrow">WELCOME TO PLAYNEX</p>
        <h1>Ready to <span>Play?</span></h1>
        <p>56 Mini-Games inside 7 Categories!</p>
        <div class="stats">
          <div>🪙 <b>${coins}</b><small>Coins</small></div>
          <div>🔥 <b>${streak}</b><small>Streak</small></div>
          <div>🏆 <b>${wins}</b><small>Wins</small></div>
        </div>
      </section>
      <section class="featured">
        <div>
          <span class="tag">FEATURED ARENA</span>
          <h2>Quiz Arena</h2>
          <p>8 categories with voice feedback & rewards.</p>
          <button class="play" id="featured-play">EXPLORE QUIZ →</button>
        </div>
        <div class="trophy">🏆</div>
      </section>
      <section class="games-section">
        <div class="section-title">
          <div><h2>Game Categories</h2><p>Tap any category to see 8 games inside</p></div>
          <span id="all-games-btn" style="cursor:pointer;">56 GAMES</span>
        </div>
        <div class="game-grid">
          ${categories.map(c => `
            <button class="game-card cat-card" data-cat="${c.id}">
              <span class="game-icon">${c.icon}</span>
              <span class="game-name">${c.id}</span>
              <span class="game-desc">${c.desc}</span>
              <span class="game-type">${c.tag}</span>
            </button>
          `).join('')}
        </div>
      </section>
    </main>
    ${getNav('Home')}
  `;
  document.getElementById('featured-play').onclick = () => { sfxClick(); openSubMenu('Brain Quiz'); };
  document.getElementById('all-games-btn').onclick = () => { sfxClick(); activeTab = 'Games'; renderApp(); };
  bindGlobalEvents();
}

function openSubMenu(catId) {
  const cat = categories.find(c => c.id === catId);
  speak(`Select a game in ${cat.id}`);
  document.querySelector('#app').innerHTML = `
    <header>
      <button id="back-home" style="background:#2a2a3d;color:#fff;border:none;padding:8px 14px;border-radius:8px;">← Back</button>
      <div class="brand"><span>${cat.icon} ${cat.id}</span></div>
      <div style="width:55px;">🪙 ${coins}</div>
    </header>
    <main>
      <section class="games-section">
        <div class="section-title"><div><h2>8 Games in ${cat.id}</h2><p>Choose any mode to play</p></div></div>
        <div class="game-grid">
          ${cat.subs.map((subName, idx) => `
            <button class="game-card sub-card" data-sub="${subName}">
              <span class="game-icon" style="animation-delay:${idx * 0.15}s">${cat.icon}</span>
              <span class="game-name">${subName}</span>
              <span class="game-desc">Mode #${idx + 1} • +10 Coins</span>
              <span class="game-type">PLAY</span>
            </button>
          `).join('')}
        </div>
      </section>
    </main>
  `;
  document.getElementById('back-home').onclick = () => { sfxClick(); renderApp(); };
  document.querySelectorAll('.sub-card').forEach(btn => {
    btn.onclick = () => { sfxClick(); const sub = btn.dataset.sub; speak(`Starting ${sub}`); launchSubGame(cat.id, sub); };
  });
}

function renderGamesTab() {
  document.querySelector('#app').innerHTML = `
    ${getHeader('ALL <span class="purple">GAMES</span>')}
    <main>
      <section class="games-section">
        <div class="section-title"><div><h2>7 Categories (56 Games)</h2><p>Tap a category to open its 8 games</p></div></div>
        <div class="game-grid">
          ${categories.map(c => `
            <button class="game-card cat-card" data-cat="${c.id}">
              <span class="game-icon">${c.icon}</span>
              <span class="game-name">${c.id}</span>
              <span class="game-desc">${c.desc}</span>
              <span class="game-type">${c.tag}</span>
            </button>
          `).join('')}
        </div>
      </section>
    </main>
    ${getNav('Games')}
  `;
  bindGlobalEvents();
}
function renderRankTab() {
  const players = [
    { name: 'You (Player)', score: coins, you: true },
    { name: 'Aarav_Pro', score: 650 },
    { name: 'NeonGamer', score: 420 },
    { name: 'Riya_X', score: 280 },
    { name: 'Shadow99', score: 150 }
  ].sort((a, b) => b.score - a.score);

  document.querySelector('#app').innerHTML = `
    ${getHeader('LEADER<span class="purple">BOARD</span>')}
    <main style="padding:16px;">
      <h2>Top Players 🏆</h2>
      <p style="opacity:0.7;margin-bottom:16px;">Win games across 56 modes to rank #1</p>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${players.map((p, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 16px;background:${p.you ? '#2e1d4d' : '#161625'};border:1px solid ${p.you ? '#a855f7' : '#26263a'};border-radius:14px;">
            <span><b>#${idx + 1}</b> &nbsp; ${p.name}</span>
            <span>🪙 <b>${p.score}</b></span>
          </div>
        `).join('')}
      </div>
    </main>
    ${getNav('Rank')}
  `;
  bindGlobalEvents();
}

function renderProfileTab() {
  const level = Math.floor(coins / 50) + 1;
  document.querySelector('#app').innerHTML = `
    ${getHeader('MY <span class="purple">PROFILE</span>')}
    <main style="padding:20px;text-align:center;">
      <div style="font-size:54px;margin:10px 0;">👾</div>
      <h2>PLAYNEX Player</h2>
      <p style="color:#a855f7;font-weight:bold;margin:4px 0 20px;">Level ${level} Champion</p>
      <div class="stats" style="margin-bottom:24px;">
        <div>🪙 <b>${coins}</b><small>Coins</small></div>
        <div>🔥 <b>${streak}</b><small>Streak</small></div>
        <div>🏆 <b>${wins}</b><small>Wins</small></div>
      </div>
      <button id="reset-stats" style="background:#3a1c28;color:#ff6b81;border:1px solid #ff6b81;padding:12px 20px;border-radius:12px;width:100%;">Reset Progress</button>
    </main>
    ${getNav('Profile')}
  `;
  document.getElementById('reset-stats').onclick = () => { coins = 0; streak = 0; wins = 0; speak('Progress reset'); renderApp(); };
  bindGlobalEvents();
}

function gameWrapper(catId, subTitle, content) {
  document.querySelector('#app').innerHTML = `
    <header>
      <button id="back-sub" style="background:#2a2a3d;color:#fff;border:none;padding:8px 14px;border-radius:8px;">← Back</button>
      <div class="brand"><span>${subTitle}</span></div>
      <div style="width:55px;">🪙 ${coins}</div>
    </header>
    <main style="padding:20px;text-align:center;">${content}</main>
  `;
  document.getElementById('back-sub').onclick = () => { sfxClick(); openSubMenu(catId); };
}

function launchSubGame(catId, sub) {
  if (catId === 'Brain Quiz') return playBrainQuiz(catId, sub);
  if (catId === 'Quick Math') return playQuickMath(catId, sub);
  if (catId === 'Tic Tac Toe') return playTicTacToe(catId, sub);
  if (catId === 'Memory Match') return playMemoryMatch(catId, sub);
  if (catId === 'Reaction Rush') return playReactionRush(catId, sub);
  if (catId === 'Word Puzzle') return playWordPuzzle(catId, sub);
  if (catId === 'Daily Challenge') return playDailyChallenge(catId, sub);
}

function playBrainQuiz(catId, sub) {
  const bank = {
    'Science Quiz': [{ q: 'Which planet is the Red Planet?', opts: ['Mars', 'Venus', 'Saturn', 'Mercury'], a: 'Mars' }, { q: 'Water chemical formula?', opts: ['H2O', 'CO2', 'O2', 'NaCl'], a: 'H2O' }],
    'India GK': [{ q: 'Capital of India?', opts: ['New Delhi', 'Mumbai', 'Jaipur', 'Kolkata'], a: 'New Delhi' }, { q: 'National animal of India?', opts: ['Tiger', 'Lion', 'Elephant', 'Peacock'], a: 'Tiger' }],
    'Space & Universe': [{ q: 'Largest planet in Solar System?', opts: ['Jupiter', 'Earth', 'Neptune', 'Mars'], a: 'Jupiter' }, { q: 'Closest star to Earth?', opts: ['Sun', 'Sirius', 'Alpha Centauri', 'Polaris'], a: 'Sun' }]
  };
  const list = bank[sub] || [
    { q: `[${sub}] How many continents exist?`, opts: ['7', '5', '6', '8'], a: '7' },
    { q: `[${sub}] Speed of light is fastest in?`, opts: ['Vacuum', 'Water', 'Glass', 'Air'], a: 'Vacuum' }
  ];
  const item = list[Math.floor(Math.random() * list.length)];
  gameWrapper(catId, sub, `
    <h3 style="margin:20px 0;">${item.q}</h3>
    <div style="display:flex;flex-direction:column;gap:10px;max-width:320px;margin:20px auto;">
      ${item.opts.map(o => `<button class="quiz-opt" data-val="${o}" style="padding:14px;font-size:16px;background:#1e1e2f;color:#fff;border:1px solid #333;border-radius:12px;">${o}</button>`).join('')}
    </div>
    <p id="quiz-msg" style="margin-top:15px;font-size:18px;"></p>
  `);
  document.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.val === item.a) {
        coins += 10; wins += 1; streak += 1; saveStats(); sfxWin(); speak('Correct! Plus 10 coins');
        document.getElementById('quiz-msg').innerHTML = '🎉 Correct! +10 Coins';
      } else {
        streak = 0; saveStats(); sfxLose(); speak(`Wrong! The answer is ${item.a}`);
        document.getElementById('quiz-msg').innerHTML = `❌ Answer: ${item.a}`;
      }
      setTimeout(() => playBrainQuiz(catId, sub), 1200);
    };
  });
}

function playQuickMath(catId, sub) {
  let a = Math.floor(Math.random() * 15) + 3, b = Math.floor(Math.random() * 12) + 2, qText = `${a} + ${b}`, ans = a + b;
  if (sub.includes('Subtraction')) { a += 15; qText = `${a} - ${b}`; ans = a - b; }
  else if (sub.includes('Multiplication')) { qText = `${a} × ${b}`; ans = a * b; }
  else if (sub.includes('Square')) { qText = `${a}²`; ans = a * a; }
  const opts = [ans, ans + 3, Math.max(1, ans - 2), ans + 6].sort(() => Math.random() - 0.5);

  gameWrapper(catId, sub, `
    <h2 style="font-size:36px;margin:20px 0;">${qText} = ?</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:300px;margin:20px auto;">
      ${opts.map(o => `<button class="math-opt" data-val="${o}" style="padding:16px;font-size:20px;background:#1e1e2f;color:#fff;border:1px solid #333;border-radius:12px;">${o}</button>`).join('')}
    </div>
    <p id="math-msg" style="margin-top:15px;font-size:18px;"></p>
  `);
  document.querySelectorAll('.math-opt').forEach(btn => {
    btn.onclick = () => {
      if (Number(btn.dataset.val) === ans) {
        coins += 10; wins += 1; streak += 1; saveStats(); sfxWin(); speak('Awesome! Correct answer');
        document.getElementById('math-msg').innerHTML = '✅ Correct! +10 Coins';
      } else {
        streak = 0; saveStats(); sfxLose(); speak('Wrong answer');
        document.getElementById('math-msg').innerHTML = '❌ Wrong!';
      }
      setTimeout(() => playQuickMath(catId, sub), 900);
    };
  });
}

function playTicTacToe(catId, sub) {
  let board = Array(9).fill(''), turn = 'X', active = true;
  const vsBot = sub.includes('Bot') || sub.includes('Pro');
  function render() {
    gameWrapper(catId, sub, `
      <p id="ttt-status" style="margin-bottom:15px;font-size:18px;">Turn: <b>${turn}</b> ${vsBot ? '(You = X)' : ''}</p>
      <div style="display:grid;grid-template-columns:repeat(3,80px);gap:10px;justify-content:center;margin:20px auto;">
        ${board.map((c, i) => `<button class="ttt-cell" data-i="${i}" style="height:80px;font-size:32px;font-weight:bold;background:#1e1e2f;color:${c==='X'?'#a855f7':'#38bdf8'};border:1px solid #333;border-radius:12px;">${c}</button>`).join('')}
      </div>
      <button id="ttt-reset" class="play" style="margin-top:15px;">Restart</button>
    `);
    document.querySelectorAll('.ttt-cell').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (!active || board[i]) return;
        sfxClick(); board[i] = turn;
        if (checkEnd()) return;
        turn = turn === 'X' ? 'O' : 'X';
        if (vsBot && turn === 'O' && active) {
          const empty = board.map((v, idx) => v === '' ? idx : null).filter(v => v !== null);
          const pick = empty[Math.floor(Math.random() * empty.length)];
          board[pick] = 'O';
          if (checkEnd()) return;
          turn = 'X';
        }
        render();
      };
    });
    document.getElementById('ttt-reset').onclick = () => playTicTacToe(catId, sub);
  }
  function checkEnd() {
    const winP = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    if (winP.some(p => p.every(idx => board[idx] === turn))) {
      active = false; coins += 15; wins += 1; streak += 1; saveStats(); sfxWin(); speak(`${turn} wins the match!`);
      render(); document.getElementById('ttt-status').innerHTML = `🎉 <b>${turn} Wins!</b> (+15 Coins)`; return true;
    }
    if (!board.includes('')) {
      active = false; sfxLose(); speak('Match draw'); render();
      document.getElementById('ttt-status').innerHTML = `🤝 <b>Draw!</b>`; return true;
    }
    return false;
  }
  render();
}

function playMemoryMatch(catId, sub) {
  const sets = {
    'Space Icons': ['🚀','🚀','🪐','🪐','🛸','🛸','🌟','🌟'],
    'Wild Animals': ['🦁','🦁','🐯','🐯','🐼','🐼','🦊','🦊'],
    'Tasty Fruits': ['🍎','🍎','🍌','🍌','🍇','🍇','🍉','🍉']
  };
  const icons = (sets[sub] || ['🔥','🔥','💎','💎','⚡','⚡','🎯','🎯']).sort(() => Math.random() - 0.5);
  let flipped = [], matched = [];
  function render() {
    gameWrapper(catId, sub, `
      <p style="margin-bottom:15px;">Match all pairs (+15 Coins)</p>
      <div style="display:grid;grid-template-columns:repeat(4,65px);gap:10px;justify-content:center;margin:20px auto;">
        ${icons.map((ic, i) => {
          const show = flipped.includes(i) || matched.includes(i);
          return `<button class="mem-card" data-i="${i}" style="height:65px;font-size:28px;background:${show ? '#2e1d4d' : '#1e1e2f'};color:#fff;border:1px solid #333;border-radius:12px;">${show ? ic : '❓'}</button>`;
        }).join('')}
      </div>
    `);
    document.querySelectorAll('.mem-card').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (flipped.length === 2 || flipped.includes(i) || matched.includes(i)) return;
        sfxClick(); flipped.push(i); render();
        if (flipped.length === 2) {
          const [a, b] = flipped;
          if (icons[a] === icons[b]) {
            matched.push(a, b); flipped = []; sfxWin();
            if (matched.length === icons.length) {
              coins += 15; wins += 1; streak += 1; saveStats(); speak('Memory cleared! 15 coins earned');
              setTimeout(() => playMemoryMatch(catId, sub), 900);
            } else render();
          } else {
            setTimeout(() => { flipped = []; render(); }, 600);
          }
        }
      };
    });
  }
  render();
}

function playReactionRush(catId, sub) {
  let state = 'wait', startTime = 0;
  function render(bg, text) {
    gameWrapper(catId, sub, `
      <p style="margin-bottom:15px;">Tap immediately when box turns GREEN!</p>
      <div id="react-box" style="height:180px;max-width:300px;margin:20px auto;background:${bg};border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;cursor:pointer;">
        ${text}
      </div>
    `);
    document.getElementById('react-box').onclick = () => {
      if (state === 'ready') {
        const ms = Date.now() - startTime;
        coins += 10; wins += 1; streak += 1; saveStats(); sfxWin(); speak(`${ms} milliseconds! Great speed`);
        render('#1e1e2f', `⚡ ${ms} ms! (+10 Coins)<br><small>Tap to play again</small>`);
        state = 'done';
      } else if (state === 'done') playReactionRush(catId, sub);
    };
  }
  render('#7f1d1d', 'Wait for Green...');
  setTimeout(() => {
    if (document.getElementById('react-box')) {
      state = 'ready'; startTime = Date.now(); playTone(880, 'sine', 0.1);
      render('#15803d', 'TAP NOW!');
    }
  }, Math.floor(Math.random() * 2000) + 1200);
}

function playWordPuzzle(catId, sub) {
  const words = [
    { scramble: 'L P A Y N E X', word: 'PLAYNEX', hint: 'This gaming app' },
    { scramble: 'G A L A X Y', word: 'GALAXY', hint: 'Milky Way is one' },
    { scramble: 'C H A M P I O N', word: 'CHAMPION', hint: 'Number 1 winner' },
    { scramble: 'R O C K E T', word: 'ROCKET', hint: 'Goes to space' }
  ];
  const item = words[Math.floor(Math.random() * words.length)];
  gameWrapper(catId, sub, `
    <p style="opacity:0.7;">Hint: ${item.hint}</p>
    <h2 style="letter-spacing:4px;margin:20px 0;color:#a855f7;">${item.scramble}</h2>
    <input id="word-inp" placeholder="Type unscrambled word" style="padding:12px;border-radius:10px;border:1px solid #444;background:#1e1e2f;color:#fff;text-align:center;font-size:16px;width:80%;max-width:260px;" />
    <br><button id="word-check" class="play" style="margin-top:14px;">Submit Word</button>
    <p id="word-msg" style="margin-top:15px;font-size:18px;"></p>
  `);
  document.getElementById('word-check').onclick = () => {
    const val = document.getElementById('word-inp').value.trim().toUpperCase();
    if (val === item.word) {
      coins += 15; wins += 1; streak += 1; saveStats(); sfxWin(); speak('Correct word! Plus 15 coins');
      document.getElementById('word-msg').innerHTML = '🎉 Correct! +15 Coins';
      setTimeout(() => playWordPuzzle(catId, sub), 1000);
    } else {
      sfxLose(); speak('Try again');
      document.getElementById('word-msg').innerHTML = '❌ Try again!';
    }
  };
}

function playDailyChallenge(catId, sub) {
  const key = 'pn_daily_' + sub;
  const today = new Date().toDateString();
  const claimed = localStorage.getItem(key) === today;
  gameWrapper(catId, sub, `
    <div style="font-size:60px;margin:15px 0;">🎁</div>
    <h2>${sub}</h2>
    <p style="opacity:0.8;margin:10px 0 20px;">Claim your +25 Coins reward for this quest!</p>
    <button id="claim-btn" class="play" ${claimed ? 'disabled style="opacity:0.5;"' : ''}>
      ${claimed ? '✅ Claimed Today' : 'Claim +25 Coins'}
    </button>
  `);
  if (!claimed) {
    document.getElementById('claim-btn').onclick = () => {
      coins += 25; streak += 1; localStorage.setItem(key, today); saveStats(); sfxWin(); speak('Reward claimed! 25 coins added');
      playDailyChallenge(catId, sub);
    };
  }
}

renderApp();
