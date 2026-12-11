import './style.css'

const defaultCategories = [
  { id: 'Brain Quiz', icon: '🧠', desc: 'Quiz Topics', tag: 'QUIZ', subs: ['Science Quiz', 'India GK', 'Space & Universe', 'World History', 'Sports Trivia', 'Tech & Coding', 'Geography', 'Movies & Fun'] },
  { id: 'Quick Math', icon: '⚡', desc: 'Math Modes', tag: 'BRAIN', subs: ['Addition Rush', 'Subtraction Pro', 'Multiplication', 'Division Master', 'Square Numbers', 'Missing Number', 'True or False', 'Mixed Algebra'] },
  { id: 'Tic Tac Toe', icon: '❌', desc: 'Battle Modes', tag: 'BOARD', subs: ['Classic 2 Player', 'Vs Smart Bot', 'Speed Blitz', 'Neon Arena', 'Pro Championship', 'Reverse Mode', 'Practice Match', 'Grand Finale'] },
  { id: 'Memory Match', icon: '🧩', desc: 'Card Themes', tag: 'PUZZLE', subs: ['Block Blast', 'Space Icons', 'Wild Animals', 'Tasty Fruits', 'Sports Gear', 'Gemstones', 'Weather Symbols', 'Cyber Tech', 'Ocean Life'] },
  { id: 'Reaction Rush', icon: '🎯', desc: 'Reflex Tests', tag: 'ARCADE', subs: ['Classic Green', 'Neon Flash', 'Turbo Reflex', 'Night Vision', 'Pro Gamer Test', 'Laser Focus', 'Hyper Speed', 'Ultra Instinct'] },
  { id: 'Word Puzzle', icon: '🔤', desc: 'Word Packs', tag: 'PUZZLE', subs: ['Gaming Words', 'Planets & Space', 'Animals Pack', 'Countries', 'Tech Gadgets', 'Sports Words', 'Nature Pack', 'Superheroes'] },
  { id: 'Daily Challenge', icon: '🏆', desc: 'Daily Quests', tag: 'CHALLENGE', subs: ['Daily Free Gift', 'Morning Spin', 'Coin Booster', 'Streak Saver', 'Lucky Chest', 'VIP Bonus', 'Weekend Drop', 'Mega Jackpot'] }
];

let categories = JSON.parse(localStorage.getItem('pn_categories')) || defaultCategories;
let customLinks = JSON.parse(localStorage.getItem('pn_links')) || {};
customLinks['Block Blast'] = '/PLAYNEX/games/block-blast/index.html';
let winReward = Number(localStorage.getItem('pn_reward')) || 10;
let coins = Number(localStorage.getItem('pn_coins')) || 0;
let streak = Number(localStorage.getItem('pn_streak')) || 0;
let wins = Number(localStorage.getItem('pn_wins')) || 0;
let soundOn = true;
let activeTab = 'Home';


const DB_URL = "https://playnex-dd065-default-rtdb.asia-southeast1.firebasedatabase.app";
async function syncFromCloud() {
  try {
    const res = await fetch(DB_URL + "/playnex.json");
    const data = await res.json();
    if (data) {
      if (data.categories) categories = data.categories;
      if (data.customLinks) customLinks = data.customLinks;
      if (data.winReward) winReward = data.winReward;
      localStorage.setItem("pn_categories", JSON.stringify(categories));
      localStorage.setItem("pn_links", JSON.stringify(customLinks));
      renderApp();

function checkAdminRoute() {
  if (window.location.hash === "#/admin" || window.location.search.includes("admin")) {
    const pin = prompt("Enter Admin PIN:");
    if (pin === "9988") {
      activeTab = "Admin";
      renderApp();
    } else {
      window.location.hash = "";
      activeTab = "Home";
      renderApp();
    }
  }
}
window.addEventListener("hashchange", checkAdminRoute);
checkAdminRoute();

    }
  } catch (e) {}
}
async function pushToCloud() {
  try {
    await fetch(DB_URL + "/playnex.json", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categories, customLinks, winReward })
    });
  } catch (e) {}
}
syncFromCloud();

function saveAll() {
  pushToCloud();
  localStorage.setItem('pn_categories', JSON.stringify(categories));
  localStorage.setItem('pn_links', JSON.stringify(customLinks));
  localStorage.setItem('pn_reward', winReward);
  localStorage.setItem('pn_coins', coins);
  localStorage.setItem('pn_streak', streak);
  localStorage.setItem('pn_wins', wins);
}

function playTone(freq, type = 'sine', dur = 0.15) {
  if (!soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(), gain = ctx.createGain();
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
  saveAll();
  if (activeTab === 'Home') return renderHome();
  if (activeTab === 'Games') return renderGamesTab();
  if (activeTab === 'Rank') return renderRankTab();
  if (activeTab === 'Profile') return renderProfileTab();
  if (activeTab === 'Admin') return renderAdminPanel();
}

function renderHome() {
  const totalGames = categories.reduce((sum, c) => sum + c.subs.length, 0);
  document.querySelector('#app').innerHTML = `
    ${getHeader('PLAY<span class="purple">NEX</span>')}
    <main>
      <section class="welcome">
        <p class="eyebrow">WELCOME TO PLAYNEX</p>
        <h1>Ready to <span>Play?</span></h1>
        <p>${totalGames} Mini-Games inside ${categories.length} Categories!</p>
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
          <p>Play games & earn +${winReward} coins per win.</p>
          <button class="play" id="featured-play">EXPLORE QUIZ →</button>
        </div>
        <div class="trophy">🏆</div>
      </section>
      <section class="games-section">
        <div class="section-title">
          <div><h2>Game Categories</h2><p>Tap any category to explore games</p></div>
          <span id="all-games-btn" style="cursor:pointer;">${totalGames} GAMES</span>
        </div>
        <div class="game-grid">
          ${categories.map(c => `
            <button class="game-card cat-card" data-cat="${c.id}">
              <span class="game-icon">${c.icon}</span>
              <span class="game-name">${c.id}</span>
              <span class="game-desc">${c.subs.length} ${c.desc}</span>
              <span class="game-type">${c.tag}</span>
            </button>
          `).join('')}
        </div>
      </section>
    </main>
    ${getNav('Home')}
  `;
  document.getElementById('featured-play').onclick = () => { sfxClick(); if(categories[0]) openSubMenu(categories[0].id); };
  document.getElementById('all-games-btn').onclick = () => { sfxClick(); activeTab = 'Games'; renderApp(); };
  bindGlobalEvents();
}

function openSubMenu(catId) {
  const cat = categories.find(c => c.id === catId);
  if (!cat) return renderApp();
  speak(`Select a game in ${cat.id}`);
  document.querySelector('#app').innerHTML = `
    <header>
      <button id="back-home" style="background:#2a2a3d;color:#fff;border:none;padding:8px 14px;border-radius:8px;">← Back</button>
      <div class="brand"><span>${cat.icon} ${cat.id}</span></div>
      <div style="width:55px;">🪙 ${coins}</div>
    </header>
    <main>
      <section class="games-section">
        <div class="section-title"><div><h2>${cat.subs.length} Games in ${cat.id}</h2><p>Choose any mode to play</p></div></div>
        <div class="game-grid">
          ${cat.subs.map((subName, idx) => `
            <button class="game-card sub-card" data-sub="${subName}">
              <span class="game-icon" style="animation-delay:${idx * 0.15}s">${cat.icon}</span>
              <span class="game-name">${subName}</span>
              <span class="game-desc">Mode #${idx + 1} • +${winReward} Coins</span>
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
  const totalGames = categories.reduce((sum, c) => sum + c.subs.length, 0);
  document.querySelector('#app').innerHTML = `
    ${getHeader('ALL <span class="purple">GAMES</span>')}
    <main>
      <section class="games-section">
        <div class="section-title"><div><h2>${categories.length} Categories (${totalGames} Games)</h2><p>Tap a category to open games</p></div></div>
        <div class="game-grid">
          ${categories.map(c => `
            <button class="game-card cat-card" data-cat="${c.id}">
              <span class="game-icon">${c.icon}</span>
              <span class="game-name">${c.id}</span>
              <span class="game-desc">${c.subs.length} ${c.desc}</span>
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
    { name: 'Riya_X', score: 280 }
  ].sort((a, b) => b.score - a.score);

  document.querySelector('#app').innerHTML = `
    ${getHeader('LEADER<span class="purple">BOARD</span>')}
    <main style="padding:16px;">
      <h2>Top Players 🏆</h2>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
        ${players.map((p, idx) => `
          <div style="display:flex;justify-content:space-between;padding:14px;background:${p.you ? '#2e1d4d' : '#161625'};border:1px solid ${p.you ? '#a855f7' : '#26263a'};border-radius:12px;">
            <span><b>#${idx + 1}</b> ${p.name}</span>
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
      <div style="font-size:50px;">👾</div>
      <h2>PLAYNEX Player</h2>
      <p style="color:#a855f7;margin-bottom:16px;">Level ${level} Champion</p>
      <div class="stats" style="margin-bottom:20px;">
        <div>🪙 <b>${coins}</b><small>Coins</small></div>
        <div>🔥 <b>${streak}</b><small>Streak</small></div>
        <div>🏆 <b>${wins}</b><small>Wins</small></div>
      </div>
      
      <button id="reset-stats" style="background:#3a1c28;color:#ff6b81;border:1px solid #ff6b81;padding:12px;border-radius:12px;width:100%;">Reset Progress</button>
    </main>
    ${getNav('Profile')}
  `;
  
  document.getElementById('reset-stats').onclick = () => { coins = 0; streak = 0; wins = 0; speak('Reset done'); renderApp(); };
  bindGlobalEvents();
}
function renderAdminPanel() {
  document.querySelector('#app').innerHTML = `
    <header>
      <button id="exit-admin" style="background:#2a2a3d;color:#fff;border:none;padding:8px 14px;border-radius:8px;">← Exit</button>
      <div class="brand"><span>🔐 ADMIN <span class="purple">PANEL</span></span></div>
      <div style="width:40px;"></div>
    </header>
    <main style="padding:16px;display:flex;flex-direction:column;gap:16px;">
      <div style="background:#161625;padding:14px;border-radius:12px;border:1px solid #26263a;">
        <h3>➕ Add New Game</h3>
        <select id="adm-cat" style="width:100%;padding:10px;margin:8px 0;background:#1e1e2f;color:#fff;border-radius:8px;">
          ${categories.map(c => `<option value="${c.id}">${c.icon} ${c.id}</option>`).join('')}
        </select>
        <input id="adm-new-game" placeholder="New Game Name" style="width:100%;padding:10px;margin-bottom:8px;background:#1e1e2f;color:#fff;border:1px solid #444;border-radius:8px;" />
        <input id="adm-new-url" placeholder="Game URL (Optional: https://...)" style="width:100%;padding:10px;margin-bottom:8px;background:#1e1e2f;color:#fff;border:1px solid #444;border-radius:8px;" />
        <button id="adm-add-btn" class="play" style="width:100%;">Add Game</button>
      </div>
      <div style="background:#161625;padding:14px;border-radius:12px;border:1px solid #26263a;">
        <h3>🎨 Change Icon & Name</h3>
        <select id="adm-edit-cat" style="width:100%;padding:10px;margin:8px 0;background:#1e1e2f;color:#fff;border-radius:8px;">
          ${categories.map((c, i) => `<option value="${i}">${c.icon} ${c.id}</option>`).join('')}
        </select>
        <input id="adm-icon" placeholder="New Icon (e.g. 🚀)" style="width:45%;padding:10px;background:#1e1e2f;color:#fff;border:1px solid #444;border-radius:8px;" />
        <input id="adm-name" placeholder="New Name" style="width:50%;padding:10px;background:#1e1e2f;color:#fff;border:1px solid #444;border-radius:8px;" />
        <button id="adm-save-cat" class="play" style="width:100%;margin-top:8px;">Update</button>
      </div>
      <div style="background:#161625;padding:14px;border-radius:12px;border:1px solid #26263a;">
        <h3>🗑️ Delete Games</h3>
        ${categories.map((c, cIdx) => `
          <div style="margin-top:10px;">
            <b style="color:#a855f7;">${c.icon} ${c.id}</b>
            ${c.subs.map((s, sIdx) => `
              <div style="display:flex;justify-content:space-between;padding:6px;background:#1e1e2f;border-radius:6px;margin-top:4px;">
                <span>${s}</span>
                <button class="del-sub" data-c="${cIdx}" data-s="${sIdx}" style="background:#7f1d1d;color:#fff;border:none;padding:4px 8px;border-radius:4px;">Delete</button>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </main>
  `;
  document.getElementById('exit-admin').onclick = () => { window.location.hash = ""; activeTab = 'Home'; renderApp(); };
  document.getElementById('adm-add-btn').onclick = () => {
    const name = document.getElementById('adm-new-game').value.trim();
    if (!name) return;
    const url = document.getElementById('adm-new-url').value.trim();
    if (url) customLinks[name] = url;
    categories.find(c => c.id === document.getElementById('adm-cat').value).subs.push(name);
    saveAll(); renderAdminPanel();
  };
  document.getElementById('adm-save-cat').onclick = () => {
    const idx = Number(document.getElementById('adm-edit-cat').value);
    const ic = document.getElementById('adm-icon').value.trim();
    const nm = document.getElementById('adm-name').value.trim();
    if (ic) categories[idx].icon = ic;
    if (nm) categories[idx].id = nm;
    saveAll(); renderAdminPanel();
  };
  document.querySelectorAll('.del-sub').forEach(btn => {
    btn.onclick = () => { categories[Number(btn.dataset.c)].subs.splice(Number(btn.dataset.s), 1); saveAll(); renderAdminPanel(); };
  });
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
  if (customLinks[sub]) return playExternalGame(catId, sub, customLinks[sub]);
  if (catId.includes('Math')) return playQuickMath(catId, sub);
  if (catId.includes('Tic')) return playTicTacToe(catId, sub);
  if (catId.includes('Memory')) return playMemoryMatch(catId, sub);
  if (catId.includes('Reaction')) return playReactionRush(catId, sub);
  if (catId.includes('Word')) return playWordPuzzle(catId, sub);
  if (catId.includes('Daily')) return playDailyChallenge(catId, sub);
  return playBrainQuiz(catId, sub);
}

function playBrainQuiz(catId, sub) {
  const qs = [
    { q: `[${sub}] Red Planet?`, opts: ['Mars', 'Venus', 'Jupiter', 'Saturn'], a: 'Mars' },
    { q: `[${sub}] Capital of India?`, opts: ['New Delhi', 'Mumbai', 'Kolkata', 'Chennai'], a: 'New Delhi' },
    { q: `[${sub}] Continents on Earth?`, opts: ['7', '5', '6', '8'], a: '7' }
  ];
  const item = qs[Math.floor(Math.random() * qs.length)];
  gameWrapper(catId, sub, `
    <h3 style="margin:20px 0;">${item.q}</h3>
    <div style="display:flex;flex-direction:column;gap:10px;max-width:300px;margin:auto;">
      ${item.opts.map(o => `<button class="quiz-opt" data-val="${o}" style="padding:14px;background:#1e1e2f;color:#fff;border:1px solid #333;border-radius:10px;">${o}</button>`).join('')}
    </div>
    <p id="quiz-msg" style="margin-top:15px;"></p>
  `);
  document.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.onclick = () => {
      if (btn.dataset.val === item.a) { coins += winReward; wins++; streak++; saveAll(); sfxWin(); speak('Correct'); document.getElementById('quiz-msg').innerHTML = '🎉 Correct!'; }
      else { streak = 0; saveAll(); sfxLose(); speak('Wrong'); document.getElementById('quiz-msg').innerHTML = `❌ ${item.a}`; }
      setTimeout(() => playBrainQuiz(catId, sub), 1000);
    };
  });
}

function playQuickMath(catId, sub) {
  const a = Math.floor(Math.random() * 15) + 3, b = Math.floor(Math.random() * 12) + 2, ans = a + b;
  const opts = [ans, ans + 3, ans - 2, ans + 5].sort(() => Math.random() - 0.5);
  gameWrapper(catId, sub, `
    <h2 style="font-size:34px;margin:20px 0;">${a} + ${b} = ?</h2>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:280px;margin:auto;">
      ${opts.map(o => `<button class="math-opt" data-val="${o}" style="padding:16px;font-size:20px;background:#1e1e2f;color:#fff;border:1px solid #333;border-radius:10px;">${o}</button>`).join('')}
    </div>
    <p id="math-msg" style="margin-top:15px;"></p>
  `);
  document.querySelectorAll('.math-opt').forEach(btn => {
    btn.onclick = () => {
      if (Number(btn.dataset.val) === ans) { coins += winReward; wins++; streak++; saveAll(); sfxWin(); speak('Correct'); document.getElementById('math-msg').innerHTML = '✅ Correct!'; }
      else { streak = 0; saveAll(); sfxLose(); speak('Wrong'); document.getElementById('math-msg').innerHTML = '❌ Wrong!'; }
      setTimeout(() => playQuickMath(catId, sub), 900);
    };
  });
}

function playTicTacToe(catId, sub) {
  let board = Array(9).fill(''), turn = 'X', active = true;
  function render() {
    gameWrapper(catId, sub, `
      <p id="ttt-status">Turn: <b>${turn}</b></p>
      <div style="display:grid;grid-template-columns:repeat(3,80px);gap:8px;justify-content:center;margin:20px auto;">
        ${board.map((c, i) => `<button class="ttt-cell" data-i="${i}" style="height:80px;font-size:30px;background:#1e1e2f;color:#a855f7;border:1px solid #333;border-radius:10px;">${c}</button>`).join('')}
      </div>
      <button id="ttt-reset" class="play">Restart</button>
    `);
    document.querySelectorAll('.ttt-cell').forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.i);
        if (!active || board[i]) return;
        sfxClick(); board[i] = turn;
        const winP = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
        if (winP.some(p => p.every(idx => board[idx] === turn))) {
          active = false; coins += winReward; wins++; streak++; saveAll(); sfxWin(); speak(`${turn} wins`); render();
          document.getElementById('ttt-status').innerHTML = `🎉 ${turn} Wins!`; return;
        }
        turn = turn === 'X' ? 'O' : 'X'; render();
      };
    });
    document.getElementById('ttt-reset').onclick = () => playTicTacToe(catId, sub);
  }
  render();
}
function playMemoryMatch(catId, sub) {
  const icons = ['🚀','🚀','🪐','🪐','💎','💎','⚡','⚡'].sort(() => Math.random() - 0.5);
  let flipped = [], matched = [];
  function render() {
    gameWrapper(catId, sub, `
      <div style="display:grid;grid-template-columns:repeat(4,65px);gap:8px;justify-content:center;margin:20px auto;">
        ${icons.map((ic, i) => `<button class="mem-card" data-i="${i}" style="height:65px;font-size:26px;background:#1e1e2f;color:#fff;border:1px solid #333;border-radius:10px;">${flipped.includes(i) || matched.includes(i) ? ic : '❓'}</button>`).join('')}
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
            if (matched.length === icons.length) { coins += winReward; wins++; streak++; saveAll(); speak('Cleared'); setTimeout(() => playMemoryMatch(catId, sub), 800); }
            else render();
          } else setTimeout(() => { flipped = []; render(); }, 600);
        }
      };
    });
  }
  render();
}

function playReactionRush(catId, sub) {
  let state = 'wait', startTime = 0;
  function render(bg, text) {
    gameWrapper(catId, sub, `<div id="react-box" style="height:180px;background:${bg};border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;margin:20px 0;">${text}</div>`);
    document.getElementById('react-box').onclick = () => {
      if (state === 'ready') { const ms = Date.now() - startTime; coins += winReward; wins++; streak++; saveAll(); sfxWin(); speak(`${ms} ms`); render('#1e1e2f', `⚡ ${ms} ms! Tap again`); state = 'done'; }
      else if (state === 'done') playReactionRush(catId, sub);
    };
  }
  render('#7f1d1d', 'Wait for Green...');
  setTimeout(() => { if (document.getElementById('react-box')) { state = 'ready'; startTime = Date.now(); render('#15803d', 'TAP NOW!'); } }, 1800);
}

function playWordPuzzle(catId, sub) {
  gameWrapper(catId, sub, `
    <h2 style="letter-spacing:4px;color:#a855f7;margin:20px 0;">L P A Y N E X</h2>
    <input id="word-inp" placeholder="Type word" style="padding:12px;border-radius:8px;background:#1e1e2f;color:#fff;border:1px solid #444;text-align:center;" />
    <div style="margin-top:12px;"><button id="word-check" class="play">Submit</button></div>
    <p id="word-msg" style="margin-top:12px;"></p>
  `);
  document.getElementById('word-check').onclick = () => {
    if (document.getElementById('word-inp').value.trim().toUpperCase() === 'PLAYNEX') { coins += winReward; wins++; streak++; saveAll(); sfxWin(); speak('Correct'); document.getElementById('word-msg').innerHTML = '🎉 Correct!'; }
    else { sfxLose(); document.getElementById('word-msg').innerHTML = '❌ Try again'; }
  };
}

function playDailyChallenge(catId, sub) {
  const key = 'pn_daily_' + sub, today = new Date().toDateString(), claimed = localStorage.getItem(key) === today;
  gameWrapper(catId, sub, `
    <div style="font-size:50px;margin:15px 0;">🎁</div>
    <h2>${sub}</h2>
    <button id="claim-btn" class="play" style="margin-top:15px;" ${claimed ? 'disabled' : ''}>${claimed ? '✅ Claimed' : `Claim +${winReward} Coins`}</button>
  `);
  if (!claimed) document.getElementById('claim-btn').onclick = () => { coins += winReward; streak++; localStorage.setItem(key, today); saveAll(); sfxWin(); speak('Claimed'); playDailyChallenge(catId, sub); };
}

renderApp();

function playExternalGame(catId, sub, url) {
  gameWrapper(catId, sub, `<iframe src="${url}" style="width:100%;height:70vh;border:none;border-radius:12px;background:#000;" allowfullscreen></iframe>`);
}
