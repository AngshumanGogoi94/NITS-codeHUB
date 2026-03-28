
const LS = {
  get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};

// ── INITIAL SEED DATA ─────────────────────────────────
const SEED_USERS = [
  { id:'u1', name:'Rahul Kumar',   email:'rahul_ug_26@cse.nits.ac.in',   password:'demo123', branch:'CSE \'26', points:12, color:'#fbbf24' },
  { id:'u2', name:'Sneha Priya',   email:'sneha_ug_26@ece.nits.ac.in',   password:'demo123', branch:'ECE \'26', points:9,  color:'#34d399' },
  { id:'u3', name:'Aryan Mishra',  email:'aryan_ug_27@cse.nits.ac.in',   password:'demo123', branch:'CSE \'27', points:8,  color:'#60a5fa' },
  { id:'u4', name:'Divya Gupta',   email:'divya_ug_27@eie.nits.ac.in',   password:'demo123', branch:'EIE \'27',  points:7,  color:'#f472b6' },

];

const SEED_QUESTIONS = [
  {
    id:'q1', userId:'u1', lang:'C++', diff:'Intermediate', solved:true,
    title:'Why does my C++ code crash with segmentation fault when using pointers?',
    body:'I\'m trying to implement a linked list in C++ but keep getting a segfault when I try to traverse the list. I\'ve checked the null pointer but still crashing on the 3rd node.',
    code:'Node* head = new Node(1);\nhead->next->data = 2; // crashes here',
    tags:['pointers','linked-list','seg-fault'], votes:14, views:87,
    upvoters:['u2','u3'], downvoters:[], time: Date.now() - 7200000,
  },
  {
    id:'q2', userId:'u2', lang:'Python', diff:'Advanced', solved:false,
    title:'How does Python\'s GIL affect multi-threading performance?',
    body:'I wrote a multi-threaded scraper in Python and noticed it\'s barely faster than single-threaded. Is this because of the GIL? How do I work around it?',
    code:'', tags:['async','runtime-error'], votes:9, views:54,
    upvoters:['u1'], downvoters:[], time: Date.now() - 18000000,
  },
  {
    id:'q3', userId:'u3', lang:'JavaScript', diff:'Intermediate', solved:true,
    title:'JavaScript Promise chaining — why does my .then() return undefined?',
    body:'I\'m chaining multiple .then() calls and the second one always receives undefined. I\'m definitely returning values but something\'s off.',
    code:'fetchData()\n  .then(data => { process(data); })\n  .then(result => console.log(result)); // undefined',
    tags:['async','logic-error'], votes:22, views:143,
    upvoters:['u1','u2','u4'], downvoters:[], time: Date.now() - 86400000,
  },
  {
    id:'q4', userId:'u4', lang:'DSA', diff:'Advanced', solved:false,
    title:'Dijkstra\'s algorithm giving wrong shortest path — what\'s wrong?',
    body:'My Dijkstra\'s implementation passes simple tests but fails on this specific graph. The priority queue seems fine but results are wrong.',
    code:'priority_queue<pair<int,int>> pq;\n// min-heap using negative weights?',
    tags:['graphs','sorting','TLE'], votes:7, views:39,
    upvoters:['u2'], downvoters:[], time: Date.now() - 10800000,
  },
  {
    id:'q5', userId:'u5', lang:'Frontend', diff:'Beginner', solved:false,
    title:'React useState not re-rendering component when I update an array',
    body:'I\'m pushing to an array stored in useState but the component doesn\'t re-render. I have to reload the page to see changes.',
    code:'const [items, setItems] = useState([]);\nitems.push(newItem); // wrong!\nsetItems(items);',
    tags:['arrays','OOP'], votes:11, views:76,
    upvoters:['u1','u3'], downvoters:[], time: Date.now() - 21600000,
  },
  {
    id:'q6', userId:'u1', lang:'C++', diff:'Intermediate', solved:false,
    title:'Merge sort vs Quick sort — which to use in CP?',
    body:'For competitive programming problems, what\'s the practical difference? Quicksort can hit O(n²) worst case with bad pivots — should I always use merge sort?',
    code:'', tags:['sorting','DSA'], votes:18, views:210,
    upvoters:['u2','u3','u4','u5'], downvoters:[], time: Date.now() - 172800000,
  },
];

const SEED_ANSWERS = [
  {
    id:'a1', questionId:'q1', userId:'u2',
    body:'The segfault is because you\'re not initializing your `next` pointer to nullptr. When you create a new node, the pointer holds a garbage value and dereferencing it causes the crash.',
    code:'struct Node {\n  int data;\n  Node* next = nullptr; // Always initialize!\n  Node(int val) : data(val), next(nullptr) {}\n};',
    votes:8, upvoters:['u1','u3'], downvoters:[], accepted:true, time: Date.now() - 7000000,
  },
  {
    id:'a2', questionId:'q3', userId:'u3',
    body:'You\'re not returning the value from inside your .then(). Every .then() callback must explicitly return something for the next one to receive it as its argument.',
    code:'fetchData()\n  .then(data => {\n    return process(data); // must return!\n  })\n  .then(result => {\n    console.log(result); // now works\n  });',
    votes:12, upvoters:['u1','u2','u4'], downvoters:[], accepted:true, time: Date.now() - 85000000,
  },
  {
    id:'a3', questionId:'q4', userId:'u1',
    body:'You\'re using a max-heap by default in C++. For Dijkstra you need a min-heap. Use: priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;',
    code:'// Min-heap for Dijkstra\npriority_queue<pair<int,int>,\n  vector<pair<int,int>>,\n  greater<pair<int,int>>> pq;\npq.push({0, source}); // {distance, node}',
    votes:5, upvoters:['u4','u2'], downvoters:[], accepted:false, time: Date.now() - 9000000,
  },
];

// ── INIT DATA ─────────────────────────────────────────
function initData() {
  if (!LS.get('codnit_init')) {
    LS.set('users', SEED_USERS);
    LS.set('questions', SEED_QUESTIONS);
    LS.set('answers', SEED_ANSWERS);
    LS.set('codnit_init', true);
  }
}

// ── DATA ACCESSORS ────────────────────────────────────
const DB = {
  users:     () => LS.get('users')     || [],
  questions: () => LS.get('questions') || [],
  answers:   () => LS.get('answers')   || [],
  saveUsers:     v => LS.set('users', v),
  saveQuestions: v => LS.set('questions', v),
  saveAnswers:   v => LS.set('answers', v),
  getUserById:   id => DB.users().find(u => u.id === id),
  getQuestionById: id => DB.questions().find(q => q.id === id),
  answersFor:  qid => DB.answers().filter(a => a.questionId === qid),
};

// ── AUTH STATE ────────────────────────────────────────
let currentUser = null;

function loadSession() {
  const id = LS.get('session_uid');
  if (id) currentUser = DB.getUserById(id);
  updateHeaderUI();
}

function updateHeaderUI() {
  const ga = document.getElementById('guestActions');
  const ua = document.getElementById('userActions');
  const mb = document.getElementById('myPostsBtn');
  if (currentUser) {
    ga.style.display = 'none';
    ua.style.display = 'flex';
    mb.style.display = 'inline-block';
    document.getElementById('headerUsername').textContent = currentUser.name.split(' ')[0];
    setAvatarEl(document.getElementById('headerAvatar'), currentUser);
    setAvatarEl(document.getElementById('menuAvatar'), currentUser);
    document.getElementById('menuName').textContent = currentUser.name;
    document.getElementById('menuPoints').textContent = currentUser.points + ' pts';
  } else {
    ga.style.display = 'flex';
    ua.style.display = 'none';
    mb.style.display = 'none';
  }
}

function setAvatarEl(el, user) {
  if (!el || !user) return;
  el.style.background = user.color || '#f5a623';
  el.textContent = user.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
}

// ── AUTH FUNCTIONS ────────────────────────────────────
function register() {
  const name   = document.getElementById('reg-name').value.trim();
  const email  = document.getElementById('reg-email').value.trim().toLowerCase();
  const branch = document.getElementById('reg-branch').value;
  const pass   = document.getElementById('reg-pass').value;

  if (!name || !email || !branch || !pass) return showToast('Please fill all fields', 'error');
  if (pass.length < 6) return showToast('Password must be at least 6 characters', 'error');
  if (!email.includes('@')) return showToast('Enter a valid email', 'error');

  const users = DB.users();
  if (users.find(u => u.email === email)) return showToast('Email already registered', 'error');

  const colors = ['#fbbf24','#34d399','#60a5fa','#f472b6','#a78bfa','#fb923c','#3ecf8e','#5ba4f5'];
  const newUser = {
    id: 'u' + Date.now(),
    name, email, password: pass, branch,
    points: 0,
    color: colors[Math.floor(Math.random() * colors.length)]
  };
  users.push(newUser);
  DB.saveUsers(users);

  currentUser = newUser;
  LS.set('session_uid', newUser.id);
  closeModal('register');
  updateHeaderUI();
  updateStats();
  showToast('Welcome to CodeNIT, ' + name.split(' ')[0] + '! 🎉', 'success');
  clearRegForm();
}

function login() {
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const pass  = document.getElementById('login-pass').value;
  if (!email || !pass) return showToast('Please enter email and password', 'error');

  const user = DB.users().find(u => u.email === email && u.password === pass);
  if (!user) return showToast('Invalid email or password', 'error');

  currentUser = user;
  LS.set('session_uid', user.id);
  closeModal('login');
  updateHeaderUI();
  renderFeed();
  updateStats();
  showToast('Welcome back, ' + user.name.split(' ')[0] + '! 👋', 'success');
  document.getElementById('login-email').value = '';
  document.getElementById('login-pass').value = '';
}

function logout() {
  currentUser = null;
  LS.set('session_uid', null);
  toggleUserMenu();
  updateHeaderUI();
  showPage('home');
  renderFeed();
  updateStats();
  showToast('Logged out successfully', 'info');
}

function clearRegForm() {
  ['reg-name','reg-email','reg-pass'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('reg-branch').value = '';
}

// ── PAGES ─────────────────────────────────────────────
let currentPage = 'home';
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  currentPage = name;
  if (name === 'home')        { renderFeed(); updateSidebar(); }
  if (name === 'leaderboard') renderLeaderboard();
  window.scrollTo(0, 0);
}

function showMyPosts() {
  if (!currentUser) return openModal('login');
  showPage('myposts');
  document.getElementById('myPostsSubtitle').textContent = currentUser.name + ' · ' + currentUser.points + ' pts';
  setMpTab(document.querySelector('.mptab.active') || document.querySelector('.mptab'), 'questions');
}

// ── FILTER STATE ──────────────────────────────────────
let filterStatus = 'all';
let filterLang   = 'all';

function setFilter(el) {
  document.querySelectorAll('.ftab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  filterStatus = el.dataset.filter;
  renderFeed();
}

function setLang(el) {
  document.querySelectorAll('.lpill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  filterLang = el.dataset.lang;
  renderFeed();
}


function initLangPills() {
  document.querySelectorAll('.lpill[data-lang]').forEach(p => {
    p.onclick = () => setLang(p);
  });
}

// ── RENDER FEED ───────────────────────────────────────
function renderFeed() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let qs = DB.questions();

  // sort newest first
  qs = qs.sort((a,b) => b.time - a.time);

  // filter
  qs = qs.filter(q => {
    const matchStatus = filterStatus === 'all' || (filterStatus === 'solved' ? q.solved : !q.solved);
    const matchLang = filterLang === 'all' || q.lang === filterLang;
    const matchSearch = !search ||
      q.title.toLowerCase().includes(search) ||
      q.body.toLowerCase().includes(search) ||
      q.lang.toLowerCase().includes(search) ||
      (q.tags || []).some(t => t.includes(search));
    return matchStatus && matchLang && matchSearch;
  });

  const feed = document.getElementById('questionFeed');
  if (!qs.length) {
    feed.innerHTML = `<div class="empty"><div class="empty-icon">🔍</div><p>No questions found. Be the first to ask!</p></div>`;
    return;
  }
  feed.innerHTML = qs.map(q => renderQCard(q)).join('');
}

function renderQCard(q) {
  const author = DB.getUserById(q.userId);
  const ansCount = DB.answersFor(q.id).length;
  const myVote = currentUser ? (q.upvoters.includes(currentUser.id) ? 'up' : q.downvoters.includes(currentUser.id) ? 'down' : '') : '';
  const ago = timeAgo(q.time);
  return `
    <div class="q-card ${q.solved ? 'solved' : 'open'}" onclick="openDetail('${q.id}')">
      <div class="q-inner">
        <div class="q-vote">
          <button class="vbtn ${myVote==='up'?'voted-up':''}" onclick="event.stopPropagation();voteQ('${q.id}',1)">&#9650;</button>
          <span class="vcount" id="qv-${q.id}">${q.votes}</span>
          <button class="vbtn ${myVote==='down'?'voted-down':''}" onclick="event.stopPropagation();voteQ('${q.id}',-1)">&#9660;</button>
        </div>
        <div class="q-main">
          <div class="q-title">${escHtml(q.title)}</div>
          <div class="q-excerpt">${escHtml(q.body)}</div>
          <div class="q-tags-row">
            <span class="qtag ${langClass(q.lang)}">${q.lang}</span>
            <span class="diff-badge diff-${q.diff}">${q.diff}</span>
            ${(q.tags||[]).map(t=>`<span class="qtag qt-gen">${t}</span>`).join('')}
            ${q.solved ? '<span class="solved-pill">&#10003; Solved</span>' : ''}
          </div>
          <div class="q-meta-row">
            <span>&#128172; ${ansCount} answer${ansCount!==1?'s':''}</span>
            <span>&#128065; ${q.views} views</span>
            <span>&#128336; ${ago}</span>
            <span class="author">${author ? author.name : 'Unknown'}</span>
          </div>
        </div>
      </div>
    </div>`;
}

// ── VOTING ────────────────────────────────────────────
function voteQ(qid, dir) {
  if (!currentUser) return showToast('Log in to vote', 'error');
  const qs = DB.questions();
  const q  = qs.find(x => x.id === qid);
  if (!q) return;
  if (q.userId === currentUser.id) return showToast('Cannot vote your own question', 'error');

  const uid = currentUser.id;
  if (dir === 1) {
    if (q.upvoters.includes(uid)) {
      q.upvoters = q.upvoters.filter(u => u !== uid); q.votes--;
    } else {
      q.upvoters.push(uid);
      q.downvoters = q.downvoters.filter(u => u !== uid);
      q.votes++;
    }
  } else {
    if (q.downvoters.includes(uid)) {
      q.downvoters = q.downvoters.filter(u => u !== uid); q.votes++;
    } else {
      q.downvoters.push(uid);
      q.upvoters = q.upvoters.filter(u => u !== uid);
      q.votes--;
    }
  }
  DB.saveQuestions(qs);
  awardPoints(q.userId, dir * 2);
  renderFeed();
  // keep detail open if it is
  const dm = document.getElementById('modal-detail');
  if (dm.classList.contains('open')) openDetail(qid);
}

function voteA(aid, dir) {
  if (!currentUser) return showToast('Log in to vote', 'error');
  const answers = DB.answers();
  const a = answers.find(x => x.id === aid);
  if (!a) return;
  if (a.userId === currentUser.id) return showToast('Cannot vote your own answer', 'error');

  const uid = currentUser.id;
  if (dir === 1) {
    if (a.upvoters.includes(uid)) {
      a.upvoters = a.upvoters.filter(u=>u!==uid); a.votes--;
    } else {
      a.upvoters.push(uid);
      a.downvoters = a.downvoters.filter(u=>u!==uid);
      a.votes++;
    }
  } else {
    if (a.downvoters.includes(uid)) {
      a.downvoters = a.downvoters.filter(u=>u!==uid); a.votes++;
    } else {
      a.downvoters.push(uid);
      a.upvoters = a.upvoters.filter(u=>u!==uid);
      a.votes--;
    }
  }
  DB.saveAnswers(answers);
  awardPoints(a.userId, dir * 3);
  openDetail(a.questionId);
}

function awardPoints(userId, pts) {
  const users = DB.users();
  const u = users.find(x => x.id === userId);
  if (u) { u.points = Math.max(0, (u.points || 0) + pts); DB.saveUsers(users); }
  if (currentUser && currentUser.id === userId) {
    currentUser = DB.getUserById(userId);
    updateHeaderUI();
  }
}

// ── QUESTION SUBMIT ───────────────────────────────────
function submitQuestion() {
  if (!currentUser) return showToast('Please log in first', 'error');
  const title = document.getElementById('q-title').value.trim();
  const lang  = document.getElementById('q-lang').value;
  const diff  = document.getElementById('q-diff').value;
  const body  = document.getElementById('q-body').value.trim();
  const code  = document.getElementById('q-code').value.trim();
  const tags  = [...document.querySelectorAll('#tagPicker .tchip.sel')].map(t => t.textContent);

  if (!title) return showToast('Please add a title', 'error');
  if (!lang)  return showToast('Please select a language/topic', 'error');
  if (!body)  return showToast('Please describe your doubt', 'error');

  const qs = DB.questions();
  const newQ = {
    id: 'q' + Date.now(), userId: currentUser.id,
    lang, diff, solved: false, title, body, code, tags,
    votes: 0, views: 0, upvoters: [], downvoters: [],
    time: Date.now(),
  };
  qs.unshift(newQ);
  DB.saveQuestions(qs);
  awardPoints(currentUser.id, 5);
  updateStats();

  closeModal('ask');
  showToast('Doubt posted! +5 pts ', 'success');

  // reset form
  ['q-title','q-body','q-code'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('q-lang').value = '';
  document.getElementById('q-diff').value = 'Intermediate';
  document.querySelectorAll('#tagPicker .tchip').forEach(t => t.classList.remove('sel'));

  renderFeed();
}

// ── ANSWER SUBMIT ─────────────────────────────────────
function submitAnswer(qid) {
  if (!currentUser) return showToast('Please log in first', 'error');
  const body = document.getElementById('reply-body').value.trim();
  const code = document.getElementById('reply-code').value.trim();
  if (!body) return showToast('Please write your answer', 'error');

  const answers = DB.answers();
  const newA = {
    id: 'a' + Date.now(), questionId: qid, userId: currentUser.id,
    body, code, votes: 0, upvoters: [], downvoters: [],
    accepted: false, time: Date.now(),
  };
  answers.push(newA);
  DB.saveAnswers(answers);
  awardPoints(currentUser.id, 10);
  updateStats();

  // Update views count & re-open detail
  incrementViews(qid);

  closeModal('detail');
  showToast('Answer posted! +10 pts 🎯', 'success');
  renderFeed();

  // Re-open the question so user sees their answer
  setTimeout(() => openDetail(qid), 300);
}

function markSolved(qid, aid) {
  if (!currentUser) return;
  const qs = DB.questions();
  const q = qs.find(x => x.id === qid);
  if (!q || q.userId !== currentUser.id) return showToast('Only the question author can mark as solved', 'error');
  q.solved = true;
  DB.saveQuestions(qs);

  if (aid) {
    const answers = DB.answers();
    const a = answers.find(x => x.id === aid);
    if (a) { a.accepted = true; DB.saveAnswers(answers); awardPoints(a.userId, 20); }
  }
  renderFeed();
  openDetail(qid);
  showToast('Marked as solved! Answerer gets +20 pts ✅', 'success');
}

function incrementViews(qid) {
  const qs = DB.questions();
  const q = qs.find(x => x.id === qid);
  if (q) { q.views++; DB.saveQuestions(qs); }
}

// ── DETAIL MODAL ──────────────────────────────────────
function openDetail(qid) {
  const q = DB.getQuestionById(qid);
  if (!q) return;
  incrementViews(qid);
  const author  = DB.getUserById(q.userId);
  const answers = DB.answersFor(qid).sort((a,b) => b.accepted - a.accepted || b.votes - a.votes);
  const isOwner = currentUser && currentUser.id === q.userId;

  let answersHtml = '';
  if (!answers.length) {
    answersHtml = '<div class="no-answers">No answers yet — be the first to help! 👇</div>';
  } else {
    answersHtml = answers.map(a => {
      const au = DB.getUserById(a.userId);
      const myVote = currentUser ? (a.upvoters.includes(currentUser.id)?'up':a.downvoters.includes(currentUser.id)?'down':'') : '';
      const canMark = isOwner && !q.solved && !a.accepted;
      return `
        <div class="answer-block" id="ans-${a.id}">
          <div class="answer-head">
            <div class="h-avatar" style="background:${au?.color||'#aaa'}">${initials(au?.name)}</div>
            <div class="h-info">
              <div class="h-name">${au?.name||'Unknown'}</div>
              <div class="h-sub">${au?.branch||''} · ${timeAgo(a.time)}</div>
            </div>
            ${a.accepted ? '<span class="solved-pill" style="margin-left:auto">&#10003; Accepted</span>' : ''}
            ${canMark ? `<button class="btn btn-sm btn-accent mark-solved-btn" style="margin-left:auto" onclick="markSolved('${qid}','${a.id}')">Mark Solved</button>` : ''}
          </div>
          <div class="answer-body">${escHtml(a.body)}</div>
          ${a.code ? `<div class="answer-code">${escHtml(a.code)}</div>` : ''}
          <div style="display:flex;align-items:center;gap:0.5rem;margin-top:0.6rem">
            <button class="vbtn ${myVote==='up'?'voted-up':''}" onclick="voteA('${a.id}',1)">&#9650;</button>
            <span class="vcount" style="font-size:0.82rem">${a.votes}</span>
            <button class="vbtn ${myVote==='down'?'voted-down':''}" onclick="voteA('${a.id}',-1)">&#9660;</button>
          </div>
        </div>`;
    }).join('');
  }

  const replyHtml = currentUser ? `
    <div class="reply-section">
      <label>Your Answer</label>
      <textarea id="reply-body" placeholder="Write your solution or explanation..."></textarea>
      <label style="margin-top:0.6rem">Code (optional)</label>
      <textarea id="reply-code" class="code-ta" placeholder="Paste code here..."></textarea>
      <div class="reply-actions">
        <button class="btn btn-ghost" onclick="closeModal('detail')">Close</button>
        <button class="btn btn-primary" onclick="submitAnswer('${qid}')">Post Answer &#8594;</button>
      </div>
    </div>` : `
    <div class="reply-section" style="text-align:center">
      <p style="color:var(--muted2);font-size:0.85rem;margin-bottom:0.75rem">Log in to post an answer</p>
      <button class="btn btn-primary" onclick="closeModal('detail');openModal('login')">Log In</button>
    </div>`;

  document.getElementById('detail-content').innerHTML = `
    <button class="modal-x" onclick="closeModal('detail')">&#10005;</button>
    <div class="detail-lang-row">
      <span class="qtag ${langClass(q.lang)}">${q.lang}</span>
      <span class="diff-badge diff-${q.diff}">${q.diff}</span>
      ${q.solved ? '<span class="solved-pill">&#10003; Solved</span>' : ''}
    </div>
    <div class="detail-title">${escHtml(q.title)}</div>
    <div class="detail-meta">
      Asked by <strong>${author?.name||'Unknown'}</strong> &bull; ${timeAgo(q.time)} &bull; ${q.views} views
    </div>
    <div class="detail-body">${escHtml(q.body)}</div>
    ${q.code ? `<div class="detail-code">${escHtml(q.code)}</div>` : ''}
    <div class="answers-header">${answers.length} Answer${answers.length!==1?'s':''}</div>
    ${answersHtml}
    ${replyHtml}
  `;
  openModal('detail');
}

// ── LEADERBOARD ───────────────────────────────────────
function renderLeaderboard() {
  const users = DB.users().slice().sort((a,b) => (b.points||0) - (a.points||0));
  const qs = DB.questions();
  const ans = DB.answers();

  const medals = ['gold','silver','bronze'];
  document.getElementById('leaderboardList').innerHTML = users.map((u, i) => {
    const qCount = qs.filter(q => q.userId === u.id).length;
    const aCount = ans.filter(a => a.userId === u.id).length;
    const solved = ans.filter(a => a.userId === u.id && a.accepted).length;
    return `
      <div class="lb-card">
        <div class="lb-rank ${medals[i]||''}">${i < 3 ? ['🥇','🥈','🥉'][i] : '#'+(i+1)}</div>
        <div class="h-avatar" style="background:${u.color||'#aaa'};width:40px;height:40px;font-size:0.9rem;">${initials(u.name)}</div>
        <div class="lb-info">
          <div class="lb-name">${u.name} ${currentUser && u.id === currentUser.id ? '<span style="color:var(--accent);font-size:0.72rem">(you)</span>' : ''}</div>
          <div class="lb-branch">${u.branch||''}</div>
          <div class="lb-stats">
            <span>&#128172; ${qCount} questions</span>
            <span>&#10003; ${aCount} answers</span>
            <span>&#127942; ${solved} accepted</span>
          </div>
        </div>
        <div class="lb-pts">${u.points||0} pts</div>
      </div>`;
  }).join('');
}

// ── SIDEBAR ───────────────────────────────────────────
function updateSidebar() {
  // Hot topics
  const langs = ['C++','Python','DSA','Java','JavaScript','Frontend','Backend'];
  const qs = DB.questions();
  const counts = {};
  langs.forEach(l => counts[l] = qs.filter(q => q.lang === l).length);
  const max = Math.max(...Object.values(counts), 1);
  const colors = ['#60a5fa','#34d399','#f472b6','#f87171','#f5a623','#a78bfa','#fb923c'];
  document.getElementById('hotTopics').innerHTML = langs.map((l,i) => `
    <div class="hot-row">
      <span>${l}</span>
      <div class="hot-bar-wrap">
        <div class="hot-bar" style="width:${Math.max(10,(counts[l]/max)*100)}%;background:${colors[i]}"></div>
      </div>
    </div>`).join('');

  // Top helpers
  const users = DB.users().slice().sort((a,b) => (b.points||0) - (a.points||0)).slice(0,5);
  document.getElementById('topHelpers').innerHTML = users.map(u => `
    <div class="helper-row">
      <div class="h-avatar" style="background:${u.color||'#aaa'}">${initials(u.name)}</div>
      <div class="h-info">
        <div class="h-name">${u.name}</div>
        <div class="h-sub">${u.branch||''}</div>
      </div>
      <span class="h-pts">${u.points||0} pts</span>
    </div>`).join('');
}

// ── MY POSTS ──────────────────────────────────────────
let mpMode = 'questions';
function setMpTab(el, mode) {
  document.querySelectorAll('.mptab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  mpMode = mode;
  renderMyPosts();
}

function renderMyPosts() {
  if (!currentUser) return;
  const feed = document.getElementById('myPostsFeed');
  if (mpMode === 'questions') {
    const qs = DB.questions().filter(q => q.userId === currentUser.id).sort((a,b) => b.time - a.time);
    if (!qs.length) {
      feed.innerHTML = '<div class="empty"><div class="empty-icon">📭</div><p>You haven\'t posted any doubts yet.</p></div>';
    } else {
      feed.innerHTML = qs.map(q => renderQCard(q)).join('');
    }
  } else {
    const ans = DB.answers().filter(a => a.userId === currentUser.id).sort((a,b) => b.time - a.time);
    if (!ans.length) {
      feed.innerHTML = '<div class="empty"><div class="empty-icon">✍️</div><p>You haven\'t answered any questions yet.</p></div>';
    } else {
      feed.innerHTML = ans.map(a => {
        const q = DB.getQuestionById(a.questionId);
        return `
          <div class="q-card ${a.accepted?'solved':'open'}" onclick="openDetail('${a.questionId}')">
            <div class="q-main" style="padding:0">
              <div style="font-size:0.72rem;color:var(--muted2);margin-bottom:0.3rem">Answer to:</div>
              <div class="q-title">${q ? escHtml(q.title) : 'Question deleted'}</div>
              <div class="q-excerpt">${escHtml(a.body)}</div>
              <div class="q-tags-row">
                ${a.accepted ? '<span class="solved-pill">&#10003; Accepted</span>' : ''}
                <span style="font-size:0.75rem;color:var(--muted2)">${a.votes} votes &bull; ${timeAgo(a.time)}</span>
              </div>
            </div>
          </div>`;
      }).join('');
    }
  }
}

// ── STATS ─────────────────────────────────────────────
function updateStats() {
  const qs  = DB.questions();
  const ans = DB.answers();
  const users = DB.users();
  const solved = qs.filter(q => q.solved).length;
  const pct = qs.length ? Math.round((solved/qs.length)*100) : 0;
  document.getElementById('statQ').textContent = qs.length;
  document.getElementById('statA').textContent = ans.length;
  document.getElementById('statU').textContent = users.length;
  document.getElementById('statS').textContent = pct + '%';
}

// ── MODALS ────────────────────────────────────────────
function openModal(name) {
  document.getElementById('modal-'+name).classList.add('open');
}
function closeModal(name) {
  document.getElementById('modal-'+name).classList.remove('open');
}
function overlayClose(e, name) {
  if (e.target === e.currentTarget) closeModal(name);
}
function toggleUserMenu() {
  document.getElementById('userMenu').classList.toggle('open');
}
document.addEventListener('click', e => {
  const chip = document.querySelector('.user-chip');
  const menu = document.getElementById('userMenu');
  if (chip && !chip.contains(e.target) && menu && !menu.contains(e.target)) {
    menu.classList.remove('open');
  }
});

// ── TAGS ──────────────────────────────────────────────
function toggleTag(el) { el.classList.toggle('sel'); }

// ── HELPERS ───────────────────────────────────────────
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function initials(name) {
  if (!name) return '?';
  return name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
}

function timeAgo(ts) {
  const diff = Date.now() - ts;
  const m = Math.floor(diff/60000);
  if (m < 1)   return 'just now';
  if (m < 60)  return m + 'm ago';
  const h = Math.floor(m/60);
  if (h < 24)  return h + 'h ago';
  const d = Math.floor(h/24);
  if (d < 30)  return d + 'd ago';
  return Math.floor(d/30) + 'mo ago';
}

const LANG_CLASS = {
  'C':'qt-c','C++':'qt-cpp','Java':'qt-java','Python':'qt-py',
  'JavaScript':'qt-js','Frontend':'qt-fe','Backend':'qt-be','DSA':'qt-dsa','Git':'qt-git',
};
function langClass(lang) { return LANG_CLASS[lang] || 'qt-gen'; }

// ── TOAST ─────────────────────────────────────────────
let toastTimer = null;
function showToast(msg, type='info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

// ── BOOT ──────────────────────────────────────────────
initData();
loadSession();
updateStats();
renderFeed();
updateSidebar();
initLangPills();