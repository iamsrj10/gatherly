// ===== GATHERLY — app.js =====

const CATEGORIES = [
  {id:'tech',    name:'Tech',       icon:'💻', color:'var(--blue)',   count:284},
  {id:'music',   name:'Music',      icon:'🎵', color:'var(--pink)',   count:156},
  {id:'sports',  name:'Sports',     icon:'⚽', color:'var(--green)',  count:203},
  {id:'study',   name:'Study',      icon:'📚', color:'var(--amber)',  count:98},
  {id:'networking',name:'Network',  icon:'🤝', color:'var(--accent)', count:167},
  {id:'art',     name:'Art',        icon:'🎨', color:'var(--teal)',   count:89},
];

const EMOJIS = ['🎯','🎪','🎸','🏆','💡','🚀','🌟','🎓','🎭','🎬','🎮','🏋️','🌿','☕','🎤'];

const EVENTS = [
  {id:1, title:'React India Summit 2025', category:'tech', emoji:'💻',
   date:'2025-05-15', time:'10:00', location:'Chennai, Tamil Nadu',
   desc:'The biggest React conference in South India. Join 500+ developers for talks, workshops, and networking. Featuring speakers from top tech companies and open-source maintainers.',
   organizer:'TechHub India', attendees:342, capacity:500, price:0,
   comments:[
     {name:'Priya',  avatar:'🧑‍💻', color:'#7c5cfc', text:'Super excited for this! Anyone carpooling from Bangalore?', time:'2h ago'},
     {name:'Ravi',   avatar:'👨‍💼', color:'#3d8bfc', text:'Will there be recordings available after?', time:'5h ago'},
   ], trending:true,  saved:false, rsvp:null},

  {id:2, title:'Electronic Music Night — SOMA', category:'music', emoji:'🎵',
   date:'2025-05-20', time:'21:00', location:'Bengaluru, Karnataka',
   desc:'Underground electronic music featuring local and international DJs. An immersive audio-visual experience you will never forget.',
   organizer:'SOMA Collective', attendees:189, capacity:300, price:799,
   comments:[
     {name:'DJ Kavya', avatar:'🎧', color:'#fc5c9c', text:"Can't wait to play for y'all! Come early for the best spot.", time:'1d ago'},
   ], trending:true,  saved:false, rsvp:null},

  {id:3, title:'5v5 Street Football Tournament', category:'sports', emoji:'⚽',
   date:'2025-05-18', time:'07:00', location:'Anna Grounds, Chennai',
   desc:'Open tournament for all skill levels. Prizes worth ₹25,000. Register your team now and compete against the best street ballers in the city.',
   organizer:'SportsMad', attendees:64, capacity:100, price:200,
   comments:[], trending:false, saved:false, rsvp:null},

  {id:4, title:'GATE 2026 Study Group', category:'study', emoji:'📚',
   date:'2025-05-12', time:'16:00', location:'Online / Zoom',
   desc:'Weekly study group for GATE CSE aspirants. Covering Data Structures and Algorithms this week. Collaborative problem-solving and doubt clearing sessions.',
   organizer:'StudyWithUs', attendees:87, capacity:150, price:0,
   comments:[
     {name:'Arun', avatar:'📖', color:'#f5a623', text:'Great initiative! What topics are planned for next week?', time:'3h ago'},
   ], trending:false, saved:false, rsvp:null},

  {id:5, title:'Startup Founders Mixer', category:'networking', emoji:'🤝',
   date:'2025-05-25', time:'18:30', location:'91springboard, Chennai',
   desc:'Monthly mixer for founders, investors, and builders. Pitch your idea, find co-founders, grow your network. Light refreshments included.',
   organizer:'StartupChennai', attendees:115, capacity:200, price:499,
   comments:[], trending:true, saved:false, rsvp:null},

  {id:6, title:'Watercolor Workshop for Beginners', category:'art', emoji:'🎨',
   date:'2025-05-22', time:'11:00', location:'The Artist Studio, Mylapore',
   desc:'Learn watercolor fundamentals with award-winning artist Meena Krishnamurthy. All materials included. Perfect for absolute beginners.',
   organizer:'ArtCircle', attendees:18, capacity:25, price:1200,
   comments:[], trending:false, saved:false, rsvp:null},

  {id:7, title:'Hackathon: AI for Social Good', category:'tech', emoji:'🚀',
   date:'2025-06-01', time:'09:00', location:'IIT Madras Research Park',
   desc:'48-hour hackathon building AI solutions for social impact. ₹5L in prizes. Open to all students and professionals. Form teams of 2–4.',
   organizer:'IIT Madras', attendees:210, capacity:500, price:0,
   comments:[], trending:true, saved:false, rsvp:null},

  {id:8, title:'Tamil Indie Music Showcase', category:'music', emoji:'🎸',
   date:'2025-05-28', time:'19:00', location:'Spaces, Nungambakkam',
   desc:"Discover next-gen Tamil indie artists. Featuring 6 bands, open mic, and meet-the-artist sessions. Don't miss the best of Chennai's independent music scene.",
   organizer:'Indie Chennai', attendees:98, capacity:250, price:350,
   comments:[], trending:false, saved:false, rsvp:null},
];

const ADMIN_USERS = [
  {name:'Alex Rivera', avatar:'😊', role:'Admin',     joined:'Jan 2025', events:12, status:'active'},
  {name:'Priya Sharma',avatar:'🧑‍💻',role:'Organizer',  joined:'Feb 2025', events:8,  status:'active'},
  {name:'Raj Kumar',   avatar:'👨‍💼',role:'Member',     joined:'Mar 2025', events:3,  status:'active'},
  {name:'Aanya Singh', avatar:'🌟', role:'Member',     joined:'Apr 2025', events:5,  status:'active'},
];

// ===== APP STATE =====
const state = {
  events:        JSON.parse(JSON.stringify(EVENTS)),
  savedEvents:   new Set(),
  rsvps:         {},
  filterCat:     'all',
  searchQuery:   '',
  sortBy:        'date',
  selectedEmoji: '🎯',
  selectedCat:   'tech',
  emojiIdx:      0,
  profile: {
    name:      'Alex Rivera',
    bio:       'Full-stack developer | Event organizer | Coffee enthusiast ☕',
    interests: ['Tech','Music','Networking','Hackathons'],
    emoji:     '😊',
  },
  chat: [
    {name:'Priya', text:"Anyone coming to the React summit? 🙌",  mine:false, color:'#7c5cfc'},
    {name:'Ravi',  text:"Yes! Let's meet up at the venue 👋",     mine:false, color:'#3d8bfc'},
    {name:'You',   text:"Definitely! See you there 🎉",           mine:true},
  ],
};

// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');

  if (page === 'home')    renderHomePage();
  if (page === 'events')  renderEventsPage();
  if (page === 'profile') renderProfilePage();
  if (page === 'admin')   renderAdminPage();
  if (page === 'create')  renderCreatePage();
}

function setActive(el) {
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  el.classList.add('active');
}
function setBnavActive(el) {
  document.querySelectorAll('.bnav-item').forEach(l => l.classList.remove('active'));
  el.classList.add('active');
}

// ===== THEME =====
function toggleTheme() {
  document.body.classList.toggle('light');
}

// ===== HELPERS =====
function catBadgeClass(cat) {
  const m = {tech:'badge-tech',music:'badge-music',sports:'badge-sports',study:'badge-study',networking:'badge-network',art:'badge-art'};
  return m[cat] || 'badge-tech';
}
function catColor(cat) {
  const m = {tech:'var(--blue)',music:'var(--pink)',sports:'var(--green)',study:'var(--amber)',networking:'var(--accent)',art:'var(--teal)'};
  return m[cat] || 'var(--accent)';
}
function fmtDate(d) {
  if (!d) return '—';
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short', year:'numeric'});
}
function fmtTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':');
  const hr = parseInt(h);
  return `${hr > 12 ? hr - 12 : hr || 12}:${m} ${hr >= 12 ? 'PM' : 'AM'}`;
}
const AVATAR_COLORS = ['#7c5cfc','#3d8bfc','#fc5c9c','#00d4aa','#f5a623','#22c997','#fc5c5c'];

function spotsLeft(ev) {
  if (!ev.capacity) return '<span style="color:var(--green)">Unlimited spots</span>';
  const left = ev.capacity - ev.attendees;
  const pct  = ev.attendees / ev.capacity;
  if (pct > 0.9) return `<span style="color:var(--red)">🔴 Only ${left} spots left!</span>`;
  return `<span style="color:var(--text2)">${left} of ${ev.capacity} spots</span>`;
}

// ===== EVENT CARD =====
function renderCard(ev) {
  const saved = state.savedEvents.has(ev.id);
  const rsvp  = state.rsvps[ev.id];
  const cat   = CATEGORIES.find(c => c.id === ev.category) || CATEGORIES[0];
  return `
  <div class="event-card" onclick="openEvent(${ev.id})">
    <div style="position:relative">
      <div class="card-img-placeholder" style="background:linear-gradient(135deg,${catColor(ev.category)}22,${catColor(ev.category)}44)">${ev.emoji}</div>
      <span class="card-badge badge ${catBadgeClass(ev.category)}">${cat.icon} ${cat.name}</span>
      <button class="card-save ${saved ? 'saved' : ''}" onclick="toggleSave(event,${ev.id})">${saved ? '❤' : '🤍'}</button>
      ${ev.trending ? '<span style="position:absolute;bottom:8px;left:12px;background:rgba(245,166,35,0.9);color:#fff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:50px">🔥 Trending</span>' : ''}
    </div>
    <div class="card-body">
      <div class="card-category">${cat.icon} ${cat.name}</div>
      <div class="card-title">${ev.title}</div>
      <div class="card-meta">
        <div class="card-meta-row"><span>📅</span> ${fmtDate(ev.date)}</div>
        <div class="card-meta-row"><span>📍</span> ${ev.location}</div>
        ${ev.price > 0
          ? `<div class="card-meta-row"><span>🎟</span> ₹${ev.price.toLocaleString()}</div>`
          : '<div class="card-meta-row"><span style="color:var(--green)">✓</span> <span style="color:var(--green)">Free</span></div>'}
      </div>
      <div class="card-footer">
        <div class="attendees">
          ${AVATAR_COLORS.slice(0, 3).map((c, i) =>
            `<div class="attendee-avatar" style="background:${c}">${String.fromCharCode(65 + i)}</div>`
          ).join('')}
          <span class="attendee-count">+${ev.attendees} going</span>
        </div>
        <button class="rsvp-btn ${rsvp === 'going' ? 'going' : ''}" onclick="quickRsvp(event,${ev.id})">
          ${rsvp === 'going' ? '✓ Going' : 'RSVP'}
        </button>
      </div>
    </div>
  </div>`;
}

// ===== HOME PAGE =====
function renderHomePage() {
  renderTrending();
  renderCategories();
  renderAIReco();
  renderHomeEvents();
}

function renderTrending() {
  const trending = state.events.filter(e => e.trending);
  const grads = [
    'linear-gradient(135deg,#7c5cfc,#fc5c9c)',
    'linear-gradient(135deg,#3d8bfc,#00d4aa)',
    'linear-gradient(135deg,#f5a623,#fc5c5c)',
    'linear-gradient(135deg,#22c997,#3d8bfc)',
  ];
  document.getElementById('trending-scroll').innerHTML = trending.map((ev, i) => `
    <div class="trending-card" style="background:${grads[i % grads.length]}" onclick="openEvent(${ev.id})">
      <div class="trending-num">${i + 1}</div>
      <div style="font-size:1.8rem;margin-bottom:6px">${ev.emoji}</div>
      <h4>${ev.title}</h4>
      <p>📅 ${fmtDate(ev.date)} · ${ev.attendees} attending</p>
    </div>
  `).join('');
}

function renderCategories() {
  document.getElementById('categories-grid').innerHTML = CATEGORIES.map(c => `
    <div class="cat-card ${state.filterCat === c.id ? 'active' : ''}" onclick="filterByCategory('${c.id}')">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} events</div>
    </div>
  `).join('');
}

function renderHomeEvents() {
  document.getElementById('home-events-grid').innerHTML =
    state.events.slice(0, 4).map(ev => renderCard(ev)).join('');
}

function renderAIReco() {
  const catMap = {Tech:'tech', Music:'music', Sports:'sports', Networking:'networking', Hackathons:'tech', Study:'study'};
  const seen = new Set();
  const recos = [];
  for (const interest of state.profile.interests) {
    const cat = catMap[interest];
    const ev  = state.events.find(e => e.category === cat && !seen.has(e.id));
    if (ev) { seen.add(ev.id); recos.push(ev); }
    if (recos.length >= 3) break;
  }
  document.getElementById('ai-recommendations').innerHTML =
    recos.map(ev => renderCard(ev)).join('');
}

function getAIReco() {
  const icon = document.getElementById('reco-icon');
  icon.classList.add('spin');
  setTimeout(() => {
    icon.classList.remove('spin');
    // Shuffle order for "freshness"
    state.events = [...state.events].sort(() => Math.random() - 0.5);
    renderAIReco();
    showToast('✦', 'AI recommendations updated!');
  }, 1000);
}

// ===== EVENTS PAGE =====
function renderEventsPage() {
  renderFilterChips();
  filterEvents();
}

function renderFilterChips() {
  const all = [{id:'all', name:'All Events', icon:'🌐'}, ...CATEGORIES];
  document.getElementById('filter-chips').innerHTML = all.map(c => `
    <span class="chip ${state.filterCat === c.id ? 'active' : ''}" onclick="filterByCategory('${c.id}', true)">
      ${c.icon} ${c.name}
    </span>
  `).join('');
}

function filterByCategory(cat, fromEvents = false) {
  state.filterCat = cat;
  if (fromEvents) { renderFilterChips(); filterEvents(); }
  else            { showPage('events'); }
}

function filterEvents() {
  const q = (document.getElementById('search-input')?.value || '').toLowerCase();
  state.searchQuery = q;

  let filtered = state.events.filter(ev => {
    const catOk  = state.filterCat === 'all' || ev.category === state.filterCat;
    const textOk = !q || ev.title.toLowerCase().includes(q) || ev.location.toLowerCase().includes(q) || ev.desc.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (state.sortBy === 'popular') filtered.sort((a, b) => b.attendees - a.attendees);
  else if (state.sortBy === 'name') filtered.sort((a, b) => a.title.localeCompare(b.title));
  else filtered.sort((a, b) => new Date(a.date) - new Date(b.date));

  const cntEl = document.getElementById('event-count');
  if (cntEl) cntEl.textContent = `(${filtered.length})`;

  const grid = document.getElementById('events-grid');
  grid.innerHTML = filtered.length
    ? filtered.map(ev => renderCard(ev)).join('')
    : '<div class="empty-state" style="grid-column:1/-1"><div class="icon">🔍</div><p>No events found. Try a different search or filter.</p></div>';
}

function sortEvents(val) {
  state.sortBy = val;
  filterEvents();
}

// ===== EVENT DETAIL =====
function openEvent(id) {
  const ev   = state.events.find(e => e.id === id);
  if (!ev) return;
  const rsvp = state.rsvps[id] || null;
  const cat  = CATEGORIES.find(c => c.id === ev.category) || CATEGORIES[0];
  const saved = state.savedEvents.has(id);

  document.getElementById('event-detail-content').innerHTML = `
    <button class="btn btn-ghost btn-sm" onclick="showPage('events')" style="margin-bottom:1.5rem">← Back to Events</button>
    <div class="event-detail-hero">${ev.emoji}</div>
    <div class="event-detail-grid">

      <!-- MAIN -->
      <div class="detail-main">
        <div class="detail-tags">
          <span class="badge ${catBadgeClass(ev.category)}" style="font-size:12px;padding:5px 12px">${cat.icon} ${cat.name}</span>
          ${ev.price === 0
            ? '<span class="badge" style="background:rgba(34,201,151,0.15);color:var(--green);font-size:12px;padding:5px 12px">Free Entry</span>'
            : `<span class="badge" style="background:rgba(245,166,35,0.15);color:var(--amber);font-size:12px;padding:5px 12px">₹${ev.price.toLocaleString()}</span>`}
          ${ev.trending ? '<span class="badge" style="background:rgba(245,166,35,0.2);color:var(--amber);font-size:12px;padding:5px 12px">🔥 Trending</span>' : ''}
        </div>
        <h1 style="font-size:1.8rem;margin-bottom:1rem">${ev.title}</h1>
        <div class="detail-info-grid">
          <div class="info-card"><div class="info-card-label">📅 Date</div><div class="info-card-value">${fmtDate(ev.date)}</div></div>
          <div class="info-card"><div class="info-card-label">⏰ Time</div><div class="info-card-value">${fmtTime(ev.time)}</div></div>
          <div class="info-card" style="grid-column:1/-1"><div class="info-card-label">📍 Location</div><div class="info-card-value">${ev.location}</div></div>
        </div>
        <div class="organizer-card">
          <div class="org-avatar">${ev.organizer[0]}</div>
          <div>
            <div style="font-size:11px;color:var(--text2);margin-bottom:2px">Organized by</div>
            <div style="font-weight:600;font-size:14px">${ev.organizer}</div>
            <div style="font-size:11px;color:var(--accent2)">View profile →</div>
          </div>
        </div>
        <h3 style="font-size:1rem;margin-bottom:10px">About this Event</h3>
        <p style="color:var(--text2);font-size:14px;line-height:1.8;margin-bottom:1.5rem">${ev.desc}</p>

        <h3 style="font-size:1rem;margin-bottom:10px">📍 Location</h3>
        <div class="map-placeholder">
          <div class="map-grid"></div>
          <div class="map-pin">📍</div>
          <div class="map-label">${ev.location}</div>
        </div>

        <!-- Comments -->
        <div class="comments-section">
          <h3 style="font-size:1rem;margin-bottom:1rem">💬 Discussion (${ev.comments.length})</h3>
          <div class="comment-input-row">
            <textarea class="comment-input" placeholder="Share your thoughts..." rows="2" id="comment-input-${id}"></textarea>
            <button class="btn btn-primary btn-sm" onclick="addComment(${id})">Post</button>
          </div>
          <div id="comments-list-${id}">${renderComments(ev.comments)}</div>
        </div>
      </div>

      <!-- SIDEBAR -->
      <div class="detail-sidebar">
        <div class="rsvp-card">
          <div class="attendees-bar">
            <div class="big-num" id="attendee-num-${id}">${ev.attendees}</div>
            <div style="color:var(--text2);font-size:13px">attending</div>
          </div>
          <div style="font-size:12px;margin-bottom:12px">${spotsLeft(ev)}</div>
          <div style="height:4px;background:var(--surface2);border-radius:2px;margin-bottom:16px;overflow:hidden">
            <div style="height:100%;width:${Math.min(100, Math.round((ev.attendees / (ev.capacity || ev.attendees)) * 100))}%;background:var(--grad);border-radius:2px;transition:width 0.5s"></div>
          </div>
          <div class="rsvp-options">
            <button class="rsvp-option going-sel ${rsvp === 'going'      ? 'selected' : ''}" onclick="setRsvp(${id},'going')">✅ Going</button>
            <button class="rsvp-option           ${rsvp === 'interested' ? 'selected' : ''}" onclick="setRsvp(${id},'interested')">⭐ Interested</button>
            <button class="rsvp-option           ${rsvp === 'not-going'  ? 'selected' : ''}" onclick="setRsvp(${id},'not-going')">✗ Not Going</button>
          </div>
          <div style="display:flex;gap:8px">
            <button class="btn btn-ghost btn-sm" style="flex:1" onclick="toggleSave(null,${id});openEvent(${id})">${saved ? '❤ Saved' : '🤍 Save'}</button>
            <button class="btn btn-ghost btn-sm" style="flex:1" onclick="shareWhatsApp(${id})">📱 Share</button>
          </div>
          <div class="divider"></div>
          <div style="text-align:center">
            <div style="font-size:12px;color:var(--text2);margin-bottom:8px">📲 Event Check-in QR</div>
            <button class="btn btn-ghost btn-sm" onclick="showQR(${id})" style="width:100%">Show QR Code</button>
          </div>
          <div class="divider"></div>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <div style="font-size:13px">🔔 Remind me</div>
            <label style="position:relative;display:inline-block;width:40px;height:22px;cursor:pointer">
              <input type="checkbox" style="opacity:0;width:0;height:0" onchange="setReminder(${id},this.checked)">
              <span id="toggle-${id}" style="position:absolute;cursor:pointer;inset:0;background:var(--surface2);border-radius:11px;border:1px solid var(--border2);transition:.3s"></span>
              <span id="toggle-thumb-${id}" style="position:absolute;cursor:pointer;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--text2);transition:.3s"></span>
            </label>
          </div>
        </div>
      </div>

    </div>
  `;
  showPage('detail');
}

function renderComments(comments) {
  if (!comments.length) return '<p style="color:var(--text2);font-size:13px;padding:12px 0">No comments yet. Be the first!</p>';
  return comments.map(c => `
    <div class="comment-card">
      <div class="comment-avatar" style="background:${c.color || '#7c5cfc'}">${c.avatar || c.name[0]}</div>
      <div class="comment-body">
        <div class="comment-name">${c.name}</div>
        <div class="comment-text">${c.text}</div>
        <div class="comment-time">${c.time}</div>
      </div>
    </div>
  `).join('');
}

function addComment(id) {
  const inp = document.getElementById(`comment-input-${id}`);
  if (!inp || !inp.value.trim()) return;
  const ev = state.events.find(e => e.id === id);
  ev.comments.unshift({name:'You', avatar:'😊', color:'#7c5cfc', text: inp.value.trim(), time:'Just now'});
  inp.value = '';
  document.getElementById(`comments-list-${id}`).innerHTML = renderComments(ev.comments);
  showToast('💬', 'Comment posted!');
}

function setRsvp(id, status) {
  const prev = state.rsvps[id];
  state.rsvps[id] = (prev === status) ? null : status;
  const ev = state.events.find(e => e.id === id);
  if (state.rsvps[id] === 'going' && prev !== 'going') { ev.attendees++; showToast('✅', "You're going! See you there 🎉"); }
  else if (prev === 'going' && state.rsvps[id] !== 'going') { ev.attendees--; showToast('ℹ', 'RSVP updated'); }
  else showToast('ℹ', 'RSVP updated');
  openEvent(id);
}

function quickRsvp(e, id) {
  e.stopPropagation();
  const prev = state.rsvps[id];
  state.rsvps[id] = (prev === 'going') ? null : 'going';
  const ev = state.events.find(ev => ev.id === id);
  if (state.rsvps[id] === 'going') { ev.attendees++; showToast('✅', "You're going! 🎉"); }
  else                              { ev.attendees--; showToast('ℹ', 'RSVP removed'); }
  const pg = document.querySelector('.page.active')?.id;
  if (pg === 'page-home')    renderHomePage();
  else if (pg === 'page-events') filterEvents();
  else if (pg === 'page-profile') renderProfilePage();
}

function toggleSave(e, id) {
  if (e) e.stopPropagation();
  if (state.savedEvents.has(id)) { state.savedEvents.delete(id); showToast('🤍', 'Removed from saved'); }
  else                           { state.savedEvents.add(id);    showToast('❤', 'Saved!'); }
  const saved = document.getElementById('saved-count');
  if (saved) saved.textContent = state.savedEvents.size;
  const pg = document.querySelector('.page.active')?.id;
  if (pg === 'page-home')    renderHomePage();
  else if (pg === 'page-events') filterEvents();
  else if (pg === 'page-profile') renderProfilePage();
}

function shareWhatsApp(id) {
  const ev  = state.events.find(e => e.id === id);
  const txt = encodeURIComponent(`Hey! Check out this event on Gatherly 🎉\n\n*${ev.title}*\n📅 ${fmtDate(ev.date)} at ${fmtTime(ev.time)}\n📍 ${ev.location}\n${ev.price === 0 ? '✅ Free Entry' : `🎟 ₹${ev.price}`}\n\nJoin us!`);
  window.open(`https://wa.me/?text=${txt}`, '_blank');
}

function showQR(id) {
  const ev = state.events.find(e => e.id === id);
  document.getElementById('modal-body').innerHTML = `
    <h3 style="font-size:1.1rem;margin-bottom:4px;text-align:center">Check-in QR Code</h3>
    <p style="color:var(--text2);font-size:12px;text-align:center;margin-bottom:16px">${ev.title}</p>
    <div class="qr-section">
      <div class="qr-box">
        <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="120" fill="white"/>
          ${buildQR()}
          <!-- corners -->
          <rect x="2"  y="2"  width="26" height="26" rx="3" fill="none" stroke="#000" stroke-width="3"/>
          <rect x="8"  y="8"  width="14" height="14" fill="#000"/>
          <rect x="92" y="2"  width="26" height="26" rx="3" fill="none" stroke="#000" stroke-width="3"/>
          <rect x="98" y="8"  width="14" height="14" fill="#000"/>
          <rect x="2"  y="92" width="26" height="26" rx="3" fill="none" stroke="#000" stroke-width="3"/>
          <rect x="8"  y="98" width="14" height="14" fill="#000"/>
        </svg>
      </div>
      <p style="font-size:11px;color:var(--text2);margin-top:8px">Event ID: EVT-${String(id).padStart(4,'0')}</p>
      <button class="btn btn-primary" style="margin-top:12px;width:100%" onclick="showToast('📱','QR saved to gallery!')">Save QR Code</button>
    </div>
  `;
  document.getElementById('modal-overlay').classList.add('open');
}

function buildQR() {
  let out = '';
  for (let i = 0; i < 11; i++) {
    for (let j = 0; j < 11; j++) {
      // Skip corner finder areas
      if ((i < 3 && j < 3) || (i < 3 && j > 7) || (i > 7 && j < 3)) continue;
      if (Math.random() > 0.45) {
        out += `<rect x="${8 + i * 10}" y="${8 + j * 10}" width="9" height="9" fill="#000"/>`;
      }
    }
  }
  return out;
}

function setReminder(id, on) {
  showToast(on ? '🔔' : '🔕', on ? "Reminder set! We'll notify you 1 hour before." : 'Reminder removed');
}

// ===== CREATE EVENT =====
function renderCreatePage() {
  document.getElementById('emoji-picker').innerHTML = EMOJIS.map((em, i) => `
    <button onclick="pickEmoji('${em}',${i})" style="width:42px;height:42px;border-radius:8px;border:2px solid ${state.emojiIdx === i ? 'var(--accent)' : 'var(--border2)'};background:var(--surface);cursor:pointer;font-size:1.4rem;transition:all 0.2s" title="${em}">${em}</button>
  `).join('');
  document.getElementById('cat-selector').innerHTML = CATEGORIES.map(c => `
    <button class="cat-select-btn ${state.selectedCat === c.id ? 'selected' : ''}" onclick="pickCat('${c.id}',this)">
      <span class="icon">${c.icon}</span>${c.name}
    </button>
  `).join('');
  const inp = document.getElementById('new-date');
  if (inp && !inp.value) {
    const d = new Date(); d.setDate(d.getDate() + 7);
    inp.value = d.toISOString().split('T')[0];
  }
}

function pickEmoji(em, i) {
  state.selectedEmoji = em; state.emojiIdx = i;
  renderCreatePage();
}
function pickCat(id, btn) {
  state.selectedCat = id;
  document.querySelectorAll('.cat-select-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function createEvent() {
  const title    = document.getElementById('new-title')?.value.trim();
  const desc     = document.getElementById('new-desc')?.value.trim();
  const date     = document.getElementById('new-date')?.value;
  const time     = document.getElementById('new-time')?.value;
  const location = document.getElementById('new-location')?.value.trim();
  const capacity = parseInt(document.getElementById('new-capacity')?.value) || 50;
  const price    = parseInt(document.getElementById('new-price')?.value)    || 0;

  if (!title || !desc || !date || !location) { showToast('⚠', 'Please fill all required fields'); return; }

  const ev = {
    id: state.events.length + 100,
    title, desc, date, time, location, capacity, price,
    category:  state.selectedCat,
    emoji:     state.selectedEmoji,
    organizer: state.profile.name,
    attendees: 1,
    comments:  [],
    trending:  false,
    saved:     false,
    rsvp:      null,
  };
  state.events.unshift(ev);
  state.rsvps[ev.id] = 'going';
  showToast('🎉', 'Event published successfully!');
  setTimeout(() => showPage('events'), 800);
}

// ===== PROFILE =====
function renderProfilePage() {
  const p = state.profile;
  document.getElementById('profile-avatar').textContent   = p.emoji;
  document.getElementById('profile-name').textContent     = p.name;
  document.getElementById('profile-bio').textContent      = p.bio;
  document.getElementById('profile-interests').innerHTML  = p.interests.map(i => `<span class="interest-chip">${i}</span>`).join('');
  document.getElementById('saved-count').textContent      = state.savedEvents.size;

  const myEvs   = state.events.filter(e => e.organizer === p.name);
  document.getElementById('hosted-count').textContent = myEvs.length;

  const savedEvs = state.events.filter(e => state.savedEvents.has(e.id));
  document.getElementById('saved-events-grid').innerHTML = savedEvs.length
    ? savedEvs.map(ev => renderCard(ev)).join('')
    : '<p style="color:var(--text2);font-size:13px">No saved events yet. Explore and save events you like!</p>';

  document.getElementById('my-events-grid').innerHTML = myEvs.length
    ? myEvs.map(ev => renderCard(ev)).join('')
    : '<p style="color:var(--text2);font-size:13px">You haven\'t created any events yet.</p>';
}

function editProfile() {
  document.getElementById('modal-body').innerHTML = `
    <h3 style="font-size:1.1rem;margin-bottom:1.5rem">Edit Profile</h3>
    <div class="form-group">
      <label class="form-label">Display Name</label>
      <input class="form-input" value="${state.profile.name}" id="edit-name">
    </div>
    <div class="form-group">
      <label class="form-label">Bio</label>
      <textarea class="form-textarea" rows="2" id="edit-bio">${state.profile.bio}</textarea>
    </div>
    <div class="form-group">
      <label class="form-label">Avatar Emoji</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${['😊','🧑‍💻','👨‍💼','🌟','🎸','🎓','🚀','☕','🦊','🎯'].map(em => `
          <button onclick="state.profile.emoji='${em}';document.querySelectorAll('.emo-opt').forEach(b=>b.style.borderColor='var(--border2)');this.style.borderColor='var(--accent)'"
            class="emo-opt" style="width:40px;height:40px;border-radius:8px;border:2px solid ${state.profile.emoji === em ? 'var(--accent)' : 'var(--border2)'};background:var(--surface);cursor:pointer;font-size:1.3rem">${em}</button>
        `).join('')}
      </div>
    </div>
    <button class="btn btn-primary" style="width:100%;margin-top:1.5rem" onclick="saveProfile()">Save Profile</button>
  `;
  document.getElementById('modal-overlay').classList.add('open');
}

function saveProfile() {
  state.profile.name = document.getElementById('edit-name').value;
  state.profile.bio  = document.getElementById('edit-bio').value;
  closeModal();
  renderProfilePage();
  showToast('✅', 'Profile updated!');
}

// ===== ADMIN =====
function renderAdminPage() {
  const total     = state.events.length;
  const attendees = state.events.reduce((s, e) => s + e.attendees, 0);
  const free      = state.events.filter(e => e.price === 0).length;

  document.getElementById('admin-stats-grid').innerHTML = [
    {label:'Total Events',    num: total,                  change:'+12%',                           color:'var(--accent)', bg:'rgba(124,92,252,0.12)'},
    {label:'Total Members',   num: '48,219',               change:'+8%',                            color:'var(--blue)',   bg:'rgba(61,139,252,0.12)'},
    {label:'Total Attendees', num: attendees.toLocaleString(), change:'+23%',                       color:'var(--green)',  bg:'rgba(34,201,151,0.12)'},
    {label:'Free Events',     num: free,                   change:`${Math.round(free/total*100)}% free`, color:'var(--amber)', bg:'rgba(245,166,35,0.12)'},
  ].map(s => `
    <div class="admin-stat-card" style="border-left:3px solid ${s.color}">
      <div style="position:absolute;right:-10px;top:-10px;width:70px;height:70px;border-radius:50%;background:${s.bg}"></div>
      <div class="admin-stat-num" style="color:${s.color}">${s.num}</div>
      <div class="admin-stat-label">${s.label}</div>
      <div class="admin-stat-change" style="color:${s.color}">↑ ${s.change}</div>
    </div>
  `).join('');

  document.getElementById('admin-events-table').innerHTML = state.events.slice(0, 6).map(ev => `
    <tr>
      <td>
        <div style="font-weight:600;font-size:13px">${ev.emoji} ${ev.title}</div>
        <div style="font-size:11px;color:var(--text2)">${ev.organizer}</div>
      </td>
      <td><span class="badge ${catBadgeClass(ev.category)}">${ev.category}</span></td>
      <td style="color:var(--text2)">${fmtDate(ev.date)}</td>
      <td><span style="font-weight:600">${ev.attendees}</span> / ${ev.capacity || '∞'}</td>
      <td><span class="status-badge" style="background:rgba(34,201,151,0.15);color:var(--green)">Active</span></td>
      <td>
        <button class="btn btn-ghost btn-sm" onclick="openEvent(${ev.id})">View</button>
        <button class="btn btn-ghost btn-sm" onclick="deleteEvent(${ev.id})" style="color:var(--red);margin-left:4px">Delete</button>
      </td>
    </tr>
  `).join('');

  document.getElementById('admin-users-table').innerHTML = ADMIN_USERS.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-size:1.2rem">${u.avatar}</span>
          <div style="font-weight:600">${u.name}</div>
        </div>
      </td>
      <td style="color:var(--text2)">${u.joined}</td>
      <td>${u.events}</td>
      <td><span class="badge" style="background:rgba(124,92,252,0.15);color:var(--accent2)">${u.role}</span></td>
      <td><span class="status-badge" style="background:rgba(34,201,151,0.15);color:var(--green)">${u.status}</span></td>
    </tr>
  `).join('');
}

function deleteEvent(id) {
  if (!confirm('Delete this event? This cannot be undone.')) return;
  state.events = state.events.filter(e => e.id !== id);
  renderAdminPage();
  showToast('🗑', 'Event deleted');
}

// ===== CHAT =====
function openChat()  { document.getElementById('chat-drawer').classList.add('open'); renderChat(); }
function closeChat() { document.getElementById('chat-drawer').classList.remove('open'); }

function renderChat() {
  const el = document.getElementById('chat-messages');
  el.innerHTML = state.chat.map(m => `
    <div class="chat-msg ${m.mine ? 'mine' : 'other'}">
      ${!m.mine ? `<div class="chat-msg-name" style="color:${m.color || 'var(--accent2)'}">${m.name}</div>` : ''}
      <div class="chat-bubble">${m.text}</div>
    </div>
  `).join('');
  el.scrollTop = el.scrollHeight;
}

function sendChat() {
  const inp = document.getElementById('chat-input');
  if (!inp.value.trim()) return;
  state.chat.push({name:'You', text: inp.value, mine:true});
  inp.value = '';
  renderChat();
  const replies = ['Great point! 👍','Totally agree!','See you there!','Who else is going?','This is so exciting!','Can\'t wait! 🎉'];
  const names   = ['Priya','Ravi','Aanya','Raj','Deepa'];
  const colors  = ['#7c5cfc','#3d8bfc','#fc5c9c','#00d4aa','#f5a623'];
  setTimeout(() => {
    const i = Math.floor(Math.random() * replies.length);
    state.chat.push({name: names[i % names.length], text: replies[i], mine:false, color: colors[i % colors.length]});
    renderChat();
  }, 800 + Math.random() * 1200);
}

// ===== MODAL =====
function closeModal(e) {
  if (e && e.target !== document.getElementById('modal-overlay')) return;
  document.getElementById('modal-overlay').classList.remove('open');
}

// ===== TOASTS =====
function showToast(icon, msg) {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="font-size:16px">${icon}</span><span style="font-size:13px">${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => { t.style.animation = 'fadeOut 0.3s ease forwards'; setTimeout(() => t.remove(), 300); }, 2500);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderHomePage();
  // Set today + 7d as default date for new events
  const d = new Date(); d.setDate(d.getDate() + 7);
  const inp = document.getElementById('new-date');
  if (inp) inp.value = d.toISOString().split('T')[0];
});
