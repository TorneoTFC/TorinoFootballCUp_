/* ═══════════════════════════════════════════════════
   TFC — TORINO FOOTBALL CUP · script.js
   ═══════════════════════════════════════════════════ */

'use strict';

/* ─────────── SQUADRE ─────────── */
const TEAMS = [
  { id:1,  name:'PRIMO LEVI', short:'GFC', logo:'STEMMA LEVI.jpg' },
  { id:2,  name:'CURIE VITTORINI', short:'MU', logo:'STEMMA VITTORINI.jpg' },
  { id:3,  name:'NATTA', short:'SS', logo:'STEMMA NATTA.jpg' },
  { id:4,  name:'PLANA', short:'VAN', logo:'STEMMA PLANA.jpg' },
  { id:5,  name:'MAJORANA TORINO', short:'PN', logo:'STEMMA MAJORANA.jpg' },
  { id:6,  name:'SOMMEILLER', short:'CR', logo:'STEMMA SOMMEILLER.jpg' },
  { id:7,  name:'MAJORANA MONCALIERI', short:'LC', logo:'STEMMA MAJORANA MONCALIERI.jpg' },
  { id:8,  name:'D AZEGLIO', short:'BB', logo:'STEMMA D_AZEGLIO_.png' },
  { id:9,  name:'CAIROLI', short:'BP', logo:'STEMMA CAIROLI_.jpg' },
  { id:10, name:'SAFA', short:'AUR', logo:'STEMMA SAFA.jpg' },
  { id:11, name:'COLOMBATTO', short:'RP', logo:'STEMMA COLOMBATTO.jpg' },
  { id:12, name:'EINSTEIN', short:'FU', logo:'STEMMA EINSTEIN.jpg' },
];

/* ─────────── PARTITE ─────────── */
// status: 'done' | 'upcoming'
// result per ogni partita è dal punto di vista NEUTRO
const MATCHES = [
  /* ── GIORNATA 1 ── */
  { round:1, date:'2026-04-11', home:10,  away:5,  homeGoals:0, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-11', home:1, away:4, homeGoals:3, awayGoals:1, status:'done' },
  { round:1, date:'2026-04-12', home:6,  away:11,  homeGoals:3, awayGoals:2, status:'done' },
  { round:1, date:'2026-04-12', home:9,  away:2, homeGoals:2, awayGoals:5, status:'done' },
  
  /* ── GIORNATA 2 ── */
  { round:2, date:'2026-04-18', home:5,  away:1,  homeGoals:0, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:3,  away:6,  homeGoals:4, awayGoals:0, status:'done' },
  { round:2, date:'2026-04-19', home:2,  away:7,  homeGoals:1, awayGoals:1, status:'done' },
  { round:2, date:'2026-04-19', home:11, away:4,  homeGoals:0, awayGoals:4, status:'done' },
  { round:2, date:'2026-04-19', home:8, away:9,  homeGoals:1, awayGoals:1, status:'done' },


  /* ── GIORNATA 3 ── */
  { round:3, date:'2026-04-25', home:7,  away:3,  homeGoals:1, awayGoals:1, status:'done' },
  { round:3, date:'2026-04-25', home:12,  away:9,  homeGoals:2, awayGoals:3, status:'done' },
  { round:3, date:'2026-04-25', home:10,  away:4, homeGoals:0, awayGoals:1, status:'done' },
  

  /* ── GIORNATA 4 ── */
  { round:4, date:'2026-05-02', home:8,  away:3,  homeGoals:1, awayGoals:6, status:'done' },
  { round:4, date:'2026-05-02', home:2,  away:5,  homeGoals:2, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-02', home:12,  away:10,  homeGoals:5, awayGoals:0, status:'done' },
  { round:4, date:'2026-05-03', home:12, away:7,  homeGoals:0, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-03', home:6, away:1,  homeGoals:1, awayGoals:1, status:'done' },
  { round:4, date:'2026-05-04', home:12, away:8,  homeGoals:2, awayGoals:3, status:'done' },
  { round:4, date:'2026-05-04', home:9, away:11,  homeGoals:0, awayGoals:1, status:'done' },

  /* ── GIORNATA 5 ── */
  { round:5, date:'2026-05-09', home:5,  away:7, homeGoals:0, awayGoals:2, status:'done' },
  { round:5, date:'2026-05-09', home:1,  away:10,  homeGoals:11, awayGoals:0, status:'done' },
  { round:5, date:'2026-05-10', home:6,  away:8,  homeGoals:9, awayGoals:1, status:'done' },
  { round:5, date:'2026-05-10', home:4,  away:2, homeGoals:0, awayGoals:0, status:'done' },
  { round:5, date:'2026-05-11', home:11,  away:3,  homeGoals:1, awayGoals:0, status:'done' },
  


  /* ── GIORNATA 6 ── 
  { round:6, date:'2025-03-22', home:1,  away:3,  homeGoals:2, awayGoals:1, status:'done' },
  { round:6, date:'2025-03-22', home:4,  away:9,  homeGoals:3, awayGoals:0, status:'done' },
  { round:6, date:'2025-03-22', home:6,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:6, date:'2025-03-22', home:7,  away:5,  homeGoals:0, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:10, away:2,  homeGoals:1, awayGoals:3, status:'done' },
  { round:6, date:'2025-03-22', home:11, away:8,  homeGoals:0, awayGoals:2, status:'done' },
*/

  /* ── GIORNATA 7 ── 
  { round:7, date:'2025-04-05', home:2,  away:12, homeGoals:3, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:3,  away:4,  homeGoals:2, awayGoals:0, status:'done' },
  { round:7, date:'2025-04-05', home:5,  away:1,  homeGoals:1, awayGoals:2, status:'done' },
  { round:7, date:'2025-04-05', home:8,  away:6,  homeGoals:2, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:9,  away:10, homeGoals:0, awayGoals:1, status:'done' },
  { round:7, date:'2025-04-05', home:11, away:7,  homeGoals:1, awayGoals:1, status:'done' },
*/


  /* ── GIORNATA 8 ── 
  { round:8, date:'2025-04-12', home:1,  away:6,  homeGoals:3, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:4,  away:5,  homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:7,  away:12, homeGoals:1, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:8,  away:3,  homeGoals:0, awayGoals:2, status:'done' },
  { round:8, date:'2025-04-12', home:10, away:11, homeGoals:2, awayGoals:0, status:'done' },
  { round:8, date:'2025-04-12', home:2,  away:9,  homeGoals:1, awayGoals:0, status:'done' },
*/


  /* ── GIORNATA 9 — IN CORSO ── 
  { round:9, date:'2025-05-10', home:3,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:5,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:6,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:9,  away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:11, away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:9, date:'2025-05-10', home:7,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 10 ── 
  { round:10, date:'2025-05-17', home:1,  away:9,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:2,  away:7,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:4,  away:11, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:5,  away:6,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:8,  away:12, homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:10, date:'2025-05-17', home:3,  away:10, homeGoals:null, awayGoals:null, status:'upcoming' },
*/


  /* ── GIORNATA 11 — ULTIMA ── 
  { round:11, date:'2025-05-24', home:6,  away:1,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:7,  away:4,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:9,  away:2,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:10, away:5,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:11, away:3,  homeGoals:null, awayGoals:null, status:'upcoming' },
  { round:11, date:'2025-05-24', home:12, away:8,  homeGoals:null, awayGoals:null, status:'upcoming' },
  */
];
/* ─────────── CALENDARIO PLAYOFF ─────────── */
const PLAYOFF_MATCHES = [
  { phase:'Quarti', code:'Q2', date:'2026-05-15', homeSeed:4, awaySeed:5, homeGoals:null, awayGoals:null, status:'upcoming', graphic:'nattavssomme.png', graphicRatio:'2 / 1' },
  { phase:'Quarti', code:'Q4', date:'2026-05-16', homeSeed:3, awaySeed:6, homeGoals:null, awayGoals:null, status:'upcoming', graphic:'CURIEVSPLANA.png', graphicRatio:'2 / 1' },
  { phase:'Quarti', code:'Q3', date:'2026-05-17', homeSeed:2, awaySeed:7, homeGoals:null, awayGoals:null, status:'upcoming', graphic:'majovscolo.png', graphicRatio:'2 / 1' },
  { phase:'Quarti', code:'Q1', date:'2026-05-17', homeSeed:1, awaySeed:8, homeGoals:null, awayGoals:null, status:'upcoming', graphic:'primoVScairoli.png', graphicRatio:'2 / 1' },
  { phase:'Semifinali', code:'S1', date:'2026-05-23', homeLabel:' NATTA', awayLabel:'Vincente Q2', homeGoals:null, awayGoals:null, status:'upcoming',graphic:'SEMIFINALE1.png', graphicRatio:'2 / 1' },
  { phase:'Semifinali', code:'S2', date:'2026-05-23', homeLabel:'Vincente Q3', awayLabel:'Vincente Q4', homeGoals:null, awayGoals:null, status:'upcoming', graphic:'SEMIFINALE2.png', graphicRatio:'2 / 1' },
  { phase:'Finale', code:'F', date:'2026-05-31', homeLabel:'Vincente S1', awayLabel:'Vincente S2', homeGoals:null, awayGoals:null, status:'upcoming', graphic:'FINALE.png', graphicRatio:'2 / 1' },
];

/* ─────────── MARCATORI ─────────── */
const SCORERS = [
  { name: "CIOCAN", team: "MAJORANA TORINO", goals: 1 },
  { name: "ABELA", team: "PRIMO LEVI", goals: 4 },
  { name: "COCO", team: "PRIMO LEVI", goals: 3 },
  { name: "PREGNOLATO", team: "PRIMO LEVI", goals: 3 },
  { name: "DONATO", team: "PLANA", goals: 3 },
  { name: "DE LUCA", team: "SOMMEILLER", goals: 2 },
  { name: "SANSEVIERO", team: "SOMMEILLER", goals: 1 },
  { name: "DI TANNO F.", team: "SOMMEILLER", goals: 1 },
  { name: "TUCCI", team: "COLOMBATTO", goals: 1 },
  { name: "CASTALDI", team: "COLOMBATTO", goals: 1 },
  { name: "FUKUDA", team: "CURIE VITTORINI", goals: 1 },
  { name: "DEHARI", team: "CURIE VITTORINI", goals: 3 },
  { name: "GUZMAN", team: "CURIE VITTORINI", goals: 4 },
  { name: "MOIZO", team: "CURIE VITTORINI", goals: 2 },
  { name: "GROSSO", team: "CURIE VITTORINI", goals: 1 },
  { name: "LACITIGNOLA", team: "CURIE VITTORINI", goals: 1 },
  { name: "LIUZZI", team: "CAIROLI", goals: 1 },
  { name: "BEGGI", team: "CAIROLI", goals: 1 },
  { name: "GRASSO", team: "NATTA", goals: 3 },
  { name: "LOMARTIRE", team: "NATTA", goals: 2 },
  { name: "ALESSIO", team: "NATTA", goals: 2 },
  { name: "DI CAPUA", team: "MAJORANA MONCALIERI", goals: 2 },
  { name: "STRATOTI", team: "CAIROLI", goals: 1 },
  { name: "SUPPO", team: "D AZEGLIO", goals: 1 },
  { name: "BABA HAY", team: "PLANA", goals: 2 },
  { name: "SEVERINA", team: "PLANA", goals: 1 },
  { name: "NEGRI", team: "MAJORANA MONCALIERI", goals: 3 },
  { name: "TUSHA", team: "CAIROLI", goals: 2 },
  { name: "BRESHAK", team: "CAIROLI", goals: 1 },
  { name: "CANETTO", team: "EINSTEIN", goals: 4 },   
  { name: "PAOLINO", team: "D AZEGLIO", goals: 1 },
  { name: "COSTA", team: "NATTA", goals: 2 },
  { name: "LOCURATOLO", team: "NATTA", goals: 1 },
  { name: "FILIPPONE", team: "NATTA", goals: 1 },
  { name: "CHIECHIO", team: "EINSTEIN", goals: 3 },
  { name: "CAVALLARO", team: "EINSTEIN", goals: 1 },
  { name: "SERRA", team: "MAJORANA TORINO", goals: 1 },
  { name: "SQUILLARO", team: "MAJORANA MONCALIERI", goals: 1 },
  { name: "CALAMITA", team: "MAJORANA MONCALIERI", goals: 3 },
  { name: "GIORDANO", team: "MAJORANA MONCALIERI", goals: 1 },
  { name: "CANTELE", team: "SOMMEILLER", goals: 6 },
  { name: "CASAZZA", team: "SOMMEILLER", goals: 2 },
  { name: "VITELLI", team: "EINSTEIN", goals: 1 },
  { name: "MUFFO", team: "D AZEGLIO", goals: 1 },
  { name: "PILLON", team: "D AZEGLIO", goals: 1 },
  { name: "BOFFANO", team: "SOMMEILLER", goals: 1 },
  { name: "DI MASCIO", team: "D AZEGLIO", goals: 1 },
  { name: "SCIARROTTA", team: "COLOMBATTO", goals: 1 },
  { name: "RUGGIERO", team: "PRIMO LEVI", goals: 2 },
  { name: "GRISAFI", team: "PRIMO LEVI", goals: 3 },
  { name: "NOVARESIO", team: "PRIMO LEVI", goals: 2 },
  { name: "MACRI", team: "PRIMO LEVI", goals: 1 },
  { name: "ABBRACCIAVENTO", team: "PRIMO LEVI", goals: 1 },
  { name: "CASAZZA", team: "PRIMO LEVI", goals: 1 },
  { name: "GAZZERI", team: "PRIMO LEVI", goals: 1 },
  { name: "CREPALDI", team: "NATTA", goals: 1 }
    
  
 

  
 
];

const PREDICTION_STORAGE_KEY = 'tfc-predictions-v1';
const PREDICTIONS_PATH = 'predictions';
let predictionScorerSearch = '';
let firebaseListenerActive = false;

function emptyPredictionState() {
  return { votes: {}, picks: {} };
}

function getFirebaseDbUrl() {
  return window.FIREBASE_DB_URL || '';
}

/* ─────────── NUOVE FUNZIONI: MARCATORI E QUICK STATS ─────────── */
function renderScorers(searchTerm = '') {
  const container = document.getElementById('scorers-list');
  if(!container) return;
  const normalizedSearch = searchTerm.trim().toLowerCase();
  
  // Ordiniamo per gol (dal più alto al più basso)
  const sortedScorers = [...SCORERS]
    .sort((a,b) => b.goals - a.goals)
    .filter(s => {
      if (!normalizedSearch) return true;
      return s.name.toLowerCase().includes(normalizedSearch) ||
        s.team.toLowerCase().includes(normalizedSearch);
    });

  if (!sortedScorers.length) {
    container.innerHTML = `
      <div class="py-4 text-center text-white-50 small">
        Nessun marcatore trovato
      </div>
    `;
    return;
  }

  container.innerHTML = sortedScorers.map((s, index) => {
    const position = index + 1;
    const team = TEAMS.find(t => t.name === s.team);
    let medalIcon = '';
    let medalClass = '';

    // Logica Medaglie per i primi 3
    if (position === 1) {
        medalIcon = '<i class="bi bi-trophy-fill medal-1"></i> ';
        medalClass = 'medal-1';
    } else if (position === 2) {
        medalIcon = '<i class="bi bi-trophy-fill medal-2"></i> ';
        medalClass = 'medal-2';
    } else if (position === 3) {
        medalIcon = '<i class="bi bi-trophy-fill medal-3"></i> ';
        medalClass = 'medal-3';
    } else {
        medalIcon = `<span class="text-white">${position}</span>`;
    }

    return `
      <div class="d-flex justify-content-between align-items-center mb-2 pb-2" style="border-bottom: 1px solid var(--tfc-border)">
        <div class="d-flex align-items-center">
          <div class="scorer-rank me-2 text-center">${medalIcon}</div>
          <div>
            <div class="fw-bold small ${medalClass}">${s.name}</div>
<div style="font-size:0.7rem;color:white;display:flex;align-items:center;gap:6px;">
  <img 
    src="${team?.logo || ''}" 
    alt="${s.team}"
    loading="lazy"
    style="width:25px;height:20px;border-radius:50%;object-fit:cover;background:#111;">
  ${s.team}
</div>
          </div>
        </div>
        <div class="pts-badge" style="font-size: 0.8rem;">${s.goals} GOL</div>
      </div>
    `;
  }).join('');
}

function initScorerSearch() {
  const searchInput = document.getElementById('scorer-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    renderScorers(searchInput.value);
  });
}

function renderQuickStats() {
  const container = document.getElementById('quick-stats');
  if(!container) return;
  
  const doneMatches = MATCHES.filter(m => m.status === 'done');
  const totalGoals = doneMatches.reduce((acc, m) => acc + (m.homeGoals || 0) + (m.awayGoals || 0), 0);
  const avgGoals = doneMatches.length ? (totalGoals / doneMatches.length).toFixed(1) : 0;

  const stats = [
    { label: 'GOL TOTALI', value: totalGoals, icon: 'bi-lightning-fill', color: 'var(--tfc-gold)' },
    { label: 'MEDIA GOL', value: avgGoals, icon: 'bi-calculator', color: 'var(--tfc-green)' },
    { label: 'PARTITE', value: doneMatches.length, icon: 'bi-calendar-check', color: '#fff' }
  ];

  container.innerHTML = stats.map(s => `
    <div class="col-md-4">
      <div class="tfc-card p-3 text-center h-100">
        <i class="bi ${s.icon} mb-2" style="font-size: 1.5rem; color: ${s.color}"></i>
        <div class="h3 fw-bold mb-0" style="font-family: 'Bebas Neue'">${s.value}</div>
        <div class="small text-white fw-bold" style="letter-spacing: 1px;">${s.label}</div>
      </div>
    </div>
  `).join('');

  renderTeamAdvancedStats();
}

/* ─────────── PRONOSTICI ─────────── */

function calcAdvancedTeamStats() {
  const stats = {};
  TEAMS.forEach(team => {
    stats[team.id] = {
      id: team.id,
      name: team.name,
      logo: team.logo,
      G: 0,
      GF: 0,
      GS: 0,
      DR: 0,
      cleanSheets: 0,
      form: [],
      formPoints: 0
    };
  });

  MATCHES
    .filter(match => match.status === 'done')
    .sort((a, b) => new Date(a.date) - new Date(b.date) || a.round - b.round)
    .forEach(match => {
      const home = stats[match.home];
      const away = stats[match.away];
      if (!home || !away) return;

      home.G++;
      away.G++;
      home.GF += match.homeGoals;
      home.GS += match.awayGoals;
      away.GF += match.awayGoals;
      away.GS += match.homeGoals;
      if (match.awayGoals === 0) home.cleanSheets++;
      if (match.homeGoals === 0) away.cleanSheets++;

      if (match.homeGoals > match.awayGoals) {
        home.form.push('W');
        away.form.push('L');
      } else if (match.homeGoals < match.awayGoals) {
        home.form.push('L');
        away.form.push('W');
      } else {
        home.form.push('D');
        away.form.push('D');
      }
    });

  Object.values(stats).forEach(team => {
    team.DR = team.GF - team.GS;
    team.lastFive = team.form.slice(-5);
    team.formPoints = team.lastFive.reduce((sum, result) => {
      if (result === 'W') return sum + 3;
      if (result === 'D') return sum + 1;
      return sum;
    }, 0);
  });

  return Object.values(stats);
}

function renderTeamAdvancedStats() {
  const recordsContainer = document.getElementById('team-record-stats');
  const cleanSheetContainer = document.getElementById('clean-sheet-list');
  if (!recordsContainer || !cleanSheetContainer) return;

  const teams = calcAdvancedTeamStats();
  const bestForm = [...teams].sort((a, b) =>
    b.formPoints - a.formPoints ||
    b.DR - a.DR ||
    b.GF - a.GF ||
    a.name.localeCompare(b.name)
  )[0];
  const bestGoalDifference = [...teams].sort((a, b) =>
    b.DR - a.DR ||
    b.GF - a.GF ||
    a.GS - b.GS ||
    a.name.localeCompare(b.name)
  )[0];

  const recordCards = [
    {
      kicker: 'Squadra più in forma',
      team: bestForm,
      value: `${bestForm.formPoints} pts`,
      detail: `Ultime ${bestForm.lastFive.length || 0}: ${formDots(bestForm.lastFive)}`
    },
    {
      kicker: 'Migliore differenza reti',
      team: bestGoalDifference,
      value: `${bestGoalDifference.DR > 0 ? '+' : ''}${bestGoalDifference.DR}`,
      detail: `${bestGoalDifference.GF} GF - ${bestGoalDifference.GS} GS`
    }
  ];

  recordsContainer.innerHTML = recordCards.map(card => `
    <div class="col-md-6">
      <div class="tfc-card p-3 h-100">
        <div class="team-stat-highlight">
          <img src="${card.team.logo}" alt="${card.team.name}" loading="lazy">
          <div class="min-w-0 flex-grow-1">
            <div class="team-stat-kicker">${card.kicker}</div>
            <div class="team-stat-name">${card.team.name}</div>
            <div class="small text-white-50">${card.detail}</div>
          </div>
          <div class="team-stat-value">${card.value}</div>
        </div>
      </div>
    </div>
  `).join('');

  cleanSheetContainer.innerHTML = [...teams]
    .sort((a, b) =>
      b.cleanSheets - a.cleanSheets ||
      b.DR - a.DR ||
      a.GS - b.GS ||
      a.name.localeCompare(b.name)
    )
    .map((team, index) => `
      <div class="clean-sheet-row">
        <div class="clean-sheet-team">
          <span class="text-white-50" style="width:22px;">${index + 1}</span>
          <img src="${team.logo}" alt="${team.name}" loading="lazy">
          <span class="clean-sheet-name">${team.name}</span>
        </div>
        <div class="clean-sheet-value">${team.cleanSheets}</div>
      </div>
    `).join('');
}

// Verifica che localStorage sia disponibile
function renderHomeStats() {
  const doneMatches = MATCHES.filter(m => m.status === 'done');
  const totalGoals = doneMatches.reduce((acc, m) => acc + (m.homeGoals || 0) + (m.awayGoals || 0), 0);
  const teamsCount = document.getElementById('homeTeamsCount');
  const matchesCount = document.getElementById('homeMatchesCount');
  const goalsCount = document.getElementById('homeGoalsCount');

  if (teamsCount) teamsCount.textContent = TEAMS.length;
  if (matchesCount) matchesCount.textContent = doneMatches.length;
  if (goalsCount) goalsCount.textContent = totalGoals;
}

function isLocalStorageAvailable() {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch(e) {
    console.warn('localStorage non disponibile. I pronostici non verranno salvati.', e);
    return false;
  }
}

// Carica i voti da Firebase
async function loadPredictionStateFromFirebase() {
  const firebaseDbUrl = getFirebaseDbUrl();
  if (!firebaseDbUrl) {
    return loadPredictionStateLocal();
  }

  try {
    const response = await fetch(`${firebaseDbUrl}/${PREDICTIONS_PATH}.json`);
    if (!response.ok) {
      console.warn('Firebase non disponibile, uso localStorage');
      return loadPredictionStateLocal();
    }
    const data = await response.json();
    const state = data || emptyPredictionState();
    console.log('✓ Pronostici caricati da Firebase:', state);
    return state;
  } catch (error) {
    console.warn('Errore nel caricamento da Firebase, uso localStorage:', error);
    return loadPredictionStateLocal();
  }
}

// Salva i voti su Firebase
async function savePredictionStateToFirebase(state) {
  const firebaseDbUrl = getFirebaseDbUrl();
  if (!firebaseDbUrl) return false;

  try {
    const response = await fetch(`${firebaseDbUrl}/${PREDICTIONS_PATH}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
    if (!response.ok) throw new Error('Firebase response not ok');
    console.log('✓ Pronostici salvati su Firebase:', state);
    return true;
  } catch (error) {
    console.error('Errore nel salvataggio su Firebase:', error);
    return false;
  }
}

// Carica da localStorage (fallback)
function loadPredictionStateLocal() {
  if (!isLocalStorageAvailable()) return emptyPredictionState();
  try {
    return JSON.parse(localStorage.getItem(PREDICTION_STORAGE_KEY)) || emptyPredictionState();
  } catch (error) {
    console.error('Errore nel caricamento da localStorage:', error);
    return emptyPredictionState();
  }
}

// Funzione wrapper che carica e sincronizza
function loadPredictionState() {
  return loadPredictionStateFromFirebase();
}

async function savePredictionState(state) {
  await savePredictionStateToFirebase(state);
  // Backup su localStorage
  if (isLocalStorageAvailable()) {
    try {
      localStorage.setItem(PREDICTION_STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Impossibile salvare backup su localStorage:', error);
    }
  }
}

// Ascolto in tempo reale dei cambiamenti
function startFirebaseListener() {
  const predictionGrid = document.getElementById('predictionGrid');
  const firebaseDbUrl = getFirebaseDbUrl();
  if (!predictionGrid || !firebaseDbUrl || typeof EventSource === 'undefined') return;
  if (firebaseListenerActive) return;
  firebaseListenerActive = true;

  const eventSource = new EventSource(`${firebaseDbUrl}/${PREDICTIONS_PATH}.json?auth=false`);

  eventSource.addEventListener('put', async (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data && data.path === '/') {
        console.log('📢 Voti aggiornati da un altro utente!');
        renderPredictions();
      }
    } catch (error) {
      console.error('Errore nel parsing del dato Firebase:', error);
    }
  });

  eventSource.addEventListener('patch', async (event) => {
    try {
      const data = JSON.parse(event.data);
      console.log('📢 Voti parzialmente aggiornati da un altro utente!');
      renderPredictions();
    } catch (error) {
      console.error('Errore nel parsing del dato Firebase:', error);
    }
  });

  eventSource.onerror = (error) => {
    console.warn('Errore nella connessione Firebase SSE:', error);
    eventSource.close();
    firebaseListenerActive = false;
  };

  console.log('✓ Listener Firebase SSE attivo');
}

function getPredictionCards() {
  const playoffTeams = calcStandings().slice(0, 8).map(s => {
    const team = teamById(s.id);
    return {
      id: `team-${s.id}`,
      label: s.name,
      sub: `${s.pts} punti nel girone`,
      logo: team?.logo || ''
    };
  });

  const scorerOptions = [...SCORERS]
    .sort((a,b) => b.goals - a.goals)
    .map(s => ({
      id: `scorer-${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      label: s.name,
      sub: `${s.team} - ${s.goals} gol`,
      team: s.team
    }));

  return [
    { id: 'winner', title: 'Chi vince il torneo?', icon: 'bi-trophy-fill', options: playoffTeams },
    { id: 'finalist', title: 'Chi arriva in finale?', icon: 'bi-stars', options: playoffTeams },
    { id: 'topscorer', title: 'Capocannoniere finale', icon: 'bi-fire', options: scorerOptions }
  ];
}

async function renderPredictions() {
  const grid = document.getElementById('predictionGrid');
  if (!grid) return;

  const state = await loadPredictionState();

  grid.innerHTML = getPredictionCards().map(card => {
    const votes = state.votes[card.id] || {};
    const total = Object.values(votes).reduce((sum, value) => sum + value, 0);
    const normalizedSearch = predictionScorerSearch.trim().toLowerCase();
    const visibleOptions = card.id === 'topscorer' && normalizedSearch
      ? card.options.filter(option =>
          option.label.toLowerCase().includes(normalizedSearch) ||
          option.team.toLowerCase().includes(normalizedSearch)
        )
      : card.options;
    const optionOrder = new Map(card.options.map((option, index) => [option.id, index]));
    const sortedOptions = [...visibleOptions].sort((a, b) => {
      const votesA = votes[a.id] || 0;
      const votesB = votes[b.id] || 0;
      return votesB - votesA || optionOrder.get(a.id) - optionOrder.get(b.id);
    });

    const searchHtml = card.id === 'topscorer'
      ? `
        <div class="prediction-search px-2 pt-2">
          <div class="input-group">
            <span class="input-group-text"><i class="bi bi-search"></i></span>
            <input id="prediction-scorer-search" type="search" class="form-control" placeholder="Cerca marcatore o squadra" value="${predictionScorerSearch}">
          </div>
        </div>
      `
      : '';
    const optionsClass = card.id === 'topscorer' ? 'prediction-options scrollable' : 'prediction-options';

    const optionsHtml = sortedOptions.map(option => {
      const voteCount = votes[option.id] || 0;
      const percent = total ? Math.round((voteCount / total) * 100) : 0;
      const activeClass = state.picks[card.id] === option.id ? ' active' : '';
      const logoHtml = option.logo
        ? `<img src="${option.logo}" alt="" style="width:24px;height:24px;border-radius:50%;object-fit:cover;background:#111;margin-right:0.45rem;">`
        : '';

      return `
        <button class="prediction-option${activeClass}" type="button" data-prediction="${card.id}" data-option="${option.id}">
          <div class="prediction-option-main">
            <span>${logoHtml}${option.label}</span>
            <span>${voteCount} voti - ${percent}%</span>
          </div>
          <div class="prediction-option-sub">${option.sub}</div>
          <div class="prediction-bar">
            <div class="prediction-bar-fill" style="width:${percent}%"></div>
          </div>
        </button>
      `;
    }).join('');

    const emptyHtml = !visibleOptions.length
      ? '<div class="py-4 text-center text-white-50 small">Nessun marcatore trovato</div>'
      : '';

    return `
      <div class="col-lg-4">
        <div class="prediction-card">
          <div class="prediction-card-head">
            <h5 class="prediction-card-title"><i class="bi ${card.icon} text-gold me-2"></i>${card.title}</h5>
            <div class="prediction-total">${total} voti</div>
          </div>
          ${searchHtml}
          <div class="${optionsClass}">${optionsHtml}${emptyHtml}</div>
        </div>
      </div>
    `;
  }).join('');
}

async function votePrediction(cardId, optionId) {
  const state = await loadPredictionState();
  state.votes[cardId] = state.votes[cardId] || {};

  const previousOption = state.picks[cardId];
  if (previousOption === optionId) return;

  if (previousOption && state.votes[cardId][previousOption]) {
    state.votes[cardId][previousOption]--;
  }

  state.votes[cardId][optionId] = (state.votes[cardId][optionId] || 0) + 1;
  state.picks[cardId] = optionId;

  await savePredictionState(state);
  renderPredictions();
}

async function exportPredictionData() {
  const state = await loadPredictionState();
  const dataStr = JSON.stringify(state, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `pronostici-tfc-${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  URL.revokeObjectURL(url);
  console.log('✓ Pronostici esportati');
}

function importPredictionData(file) {
  const reader = new FileReader();
  reader.onload = async (event) => {
    try {
      const state = JSON.parse(event.target.result);
      if (state.votes && state.picks) {
        await savePredictionState(state);
        renderPredictions();
        console.log('✓ Pronostici importati:', state);
        alert('✓ Pronostici caricati con successo!');
      } else {
        alert('❌ File non valido');
      }
    } catch (error) {
      console.error('Errore nell\'importazione:', error);
      alert('❌ Errore nel caricamento del file');
    }
  };
  reader.readAsText(file);
}

function initPredictionVotes() {
  const grid = document.getElementById('predictionGrid');
  if (!grid) return;

  grid.addEventListener('click', event => {
    const button = event.target.closest('.prediction-option');
    if (!button) return;
    votePrediction(button.dataset.prediction, button.dataset.option);
  });

  grid.addEventListener('input', event => {
    if (event.target.id !== 'prediction-scorer-search') return;
    predictionScorerSearch = event.target.value;
    renderPredictions();
    const searchInput = document.getElementById('prediction-scorer-search');
    if (searchInput) {
      searchInput.focus();
      searchInput.setSelectionRange(searchInput.value.length, searchInput.value.length);
    }
  });

  // Gestore per import file
  const importInput = document.getElementById('predictionImportFile');
  if (importInput) {
    importInput.addEventListener('change', (event) => {
      if (event.target.files.length > 0) {
        importPredictionData(event.target.files[0]);
        event.target.value = ''; // Reset input
      }
    });
  }
}






/* ─────────── HELPERS ─────────── */
const teamById = id => TEAMS.find(t => t.id === id);

function fmtDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('it-IT', { day:'2-digit', month:'short', year:'numeric' });
}

function isPastDate(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + 'T00:00:00');
  return date < today;
}

function getMatchStatusLabel(match) {
  if (match.status === 'done') return 'Risultato finale';
  return isPastDate(match.date) ? 'Da aggiornare' : 'In programma';
}

function calcStandings() {
  const stats = {};
  TEAMS.forEach(t => {
    stats[t.id] = { id:t.id, name:t.name, G:0, V:0, P:0, S:0, GF:0, GS:0, pts:0, form:[] };
  });

  MATCHES.filter(m => m.status === 'done').forEach(m => {
    const h = stats[m.home], a = stats[m.away];
    h.G++; a.G++;
    h.GF += m.homeGoals; h.GS += m.awayGoals;
    a.GF += m.awayGoals; a.GS += m.homeGoals;
    if (m.homeGoals > m.awayGoals) {
      h.V++; h.pts+=3; h.form.push('W');
      a.S++;            a.form.push('L');
    } else if (m.homeGoals < m.awayGoals) {
      a.V++; a.pts+=3; a.form.push('W');
      h.S++;            h.form.push('L');
    } else {
      h.P++; h.pts+=1; h.form.push('D');
      a.P++; a.pts+=1; a.form.push('D');
    }
  });

  return Object.values(stats).sort((a,b) =>
    b.pts - a.pts || (b.GF-b.GS) - (a.GF-a.GS) || b.GF - a.GF
  );
}

function formDots(form) {
  return form.slice(-5).map(r => `<span class="form-dot ${r}" title="${r}"></span>`).join('');
}



/* ─────────── CLASSIFICA ─────────── */
function renderRanking() {
  const standings = calcStandings();
  const tbody = document.getElementById('rankingBody');
  if (!tbody) return;
  tbody.innerHTML = '';

  standings.forEach((s, i) => {
    const pos = i + 1;
    let numClass = 'rank-num';
    if (pos === 1) numClass += ' gold';
    else if (pos === 2) numClass += ' silver';
    else if (pos === 3) numClass += ' bronze';

    let rowClass = '';
    if (pos <= 8) rowClass = 'zone-playoff';
    if (pos >= 9) rowClass = 'zone-retro';

    const dr = s.GF - s.GS;
    tbody.innerHTML += `
      <tr class="${rowClass}">
        <td><div class="${numClass}">${pos}</div></td>
       <td class="rank-team-cell">
  <div class="rank-team-wrap">
 <img class="rank-team-logo" 
  src="${teamById(s.id).logo}" 
  alt="${s.name}"
  loading="lazy"
>
    <span class="rank-team-name" title="${s.name}">${s.name}</span>
  </div>
</td>
        <td>${s.G}</td>
        <td>${s.V}</td>
        <td>${s.P}</td>
        <td>${s.S}</td>
        <td>${s.GF}</td>
        <td>${s.GS}</td>
        <td style="color:${dr>0?'var(--tfc-green)':dr<0?'var(--tfc-accent)':'#aaa'}">${dr>0?'+':''}${dr}</td>
        <td><span class="pts-badge">${s.pts}</span></td>
        <td>${formDots(s.form)}</td>
      </tr>`;
  });
}

/* ─────────── CALENDARIO ─────────── 
function renderOldCalendar() {
  const upcoming = MATCHES.filter(m => m.status === 'upcoming');
  const rounds = [...new Set(upcoming.map(m => m.round))].sort((a,b)=>a-b);
  const grid = document.getElementById('calendarGrid');
  grid.innerHTML = '';

  rounds.forEach(round => {
    const matches = upcoming.filter(m => m.round === round);
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6';
    col.innerHTML = `
      <div class="tfc-card h-100">
        <div class="tfc-card-header">
          <i class="bi bi-calendar-event"></i>
          <h5>GIORNATA ${round}</h5>
          <span class="ms-auto match-date-badge">${fmtDate(matches[0].date)}</span>
        </div>
        <div>
          ${matches.map(m => `
            <div class="match-item">
              <div class="match-team home">${teamById(m.home).name}</div>
              <div class="match-score upcoming">vs</div>
              <div class="match-team away">${teamById(m.away).name}</div>
            </div>`).join('')}
        </div>
      </div>`;
    grid.appendChild(col);
  });

  if (rounds.length === 0) {
    grid.innerHTML = `<div class="col"><p class="text-muted text-center py-4"><i class="bi bi-check-all me-2"></i>Tutte le partite sono state disputate!</p></div>`;
  }
}
 */
/* ─────────── RISULTATI ─────────── */
function getPlayoffSide(match, side, standings) {
  const seedKey = side === 'home' ? 'homeSeed' : 'awaySeed';
  const teamKey = side === 'home' ? 'home' : 'away';
  const labelKey = side === 'home' ? 'homeLabel' : 'awayLabel';

  if (match[teamKey]) {
    const team = teamById(match[teamKey]);
    return { name: team.name, logo: team.logo };
  }

  if (match[seedKey]) {
    const seededTeam = standings[match[seedKey] - 1];
    if (seededTeam) {
      const team = teamById(seededTeam.id);
      return { name: `${match[seedKey]}° ${team.name}`, logo: team.logo };
    }
  }

  return { name: match[labelKey] || 'Da definire', logo: '' };
}

function renderCalendar() {
  const grid = document.getElementById('calendarGrid');
  if (!grid) return;

  const standings = calcStandings();
  const phases = ['Quarti', 'Semifinali', 'Finale'];

  grid.innerHTML = phases.map(phase => {
    const matches = PLAYOFF_MATCHES.filter(m => m.phase === phase);
    const colClass = phase === 'Finale' ? 'col-lg-12' : 'col-lg-6';

    return `
      <div class="${colClass}">
        <div class="playoff-phase-title">
          <i class="bi bi-diagram-3-fill"></i>
          <span>${phase}</span>
        </div>
        <div class="row g-3">
          ${matches.map(match => {
            const home = getPlayoffSide(match, 'home', standings);
            const away = getPlayoffSide(match, 'away', standings);
            const statusLabel = getMatchStatusLabel(match);
            const score = match.status === 'done'
              ? `${match.homeGoals} - ${match.awayGoals}`
              : 'VS';

            if (match.graphic) {
              const graphicAlt = `${match.code} ${home.name} contro ${away.name}`;
              return `
                <div class="${phase === 'Finale' ? 'col-md-6 mx-auto' : 'col-md-6'}">
                  <button class="playoff-graphic-match${match.graphicFull ? ' playoff-graphic-match-full' : ''}" type="button" style="aspect-ratio:${match.graphicRatio || '16 / 9'}" data-full-image="${match.graphic}" data-full-alt="${graphicAlt}" aria-label="Ingrandisci immagine ${graphicAlt}">
                    <img src="${match.graphic}" alt="${graphicAlt}" loading="lazy">
                  </button>
                </div>
              `;
            }

            return `
              <div class="${phase === 'Finale' ? 'col-md-6 mx-auto' : 'col-12'}">
                <div class="tfc-card playoff-match p-3">
                  <div class="d-flex justify-content-between align-items-center mb-3">
                    <div class="playoff-code">${match.code}</div>
                    <div class="text-end">
                      <div class="match-date-badge">${fmtDate(match.date)}</div>
                      <div class="playoff-status">${statusLabel}</div>
                    </div>
                  </div>
                  <div class="d-flex align-items-center justify-content-between gap-3">
                    <div class="playoff-team">
                      ${home.logo ? `<img src="${home.logo}" alt="${home.name}" loading="lazy">` : ''}
                      <span class="playoff-team-name">${home.name}</span>
                    </div>
                    <div class="playoff-score">${score}</div>
                    <div class="playoff-team justify-content-end text-end">
                      <span class="playoff-team-name">${away.name}</span>
                      ${away.logo ? `<img src="${away.logo}" alt="${away.name}" loading="lazy">` : ''}
                    </div>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }).join('');

  initImageViewer();
}

function initImageViewer() {
  const viewer = document.getElementById('imageViewer');
  const viewerImg = document.getElementById('imageViewerImg');
  const closeBtn = document.getElementById('imageViewerClose');
  if (!viewer || !viewerImg || !closeBtn) return;

  function closeViewer() {
    viewer.classList.remove('open');
    viewer.setAttribute('aria-hidden', 'true');
    viewerImg.removeAttribute('src');
    viewerImg.alt = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-full-image]').forEach(button => {
    button.addEventListener('click', () => {
      viewerImg.src = button.dataset.fullImage;
      viewerImg.alt = button.dataset.fullAlt || 'Immagine calendario ingrandita';
      viewer.classList.add('open');
      viewer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  closeBtn.onclick = closeViewer;
  viewer.onclick = event => {
    if (event.target === viewer) closeViewer();
  };
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && viewer.classList.contains('open')) closeViewer();
  });
}

function renderResults() {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);

  // Build tabs
  const tabsEl = document.getElementById('resultTabs');
  if (!tabsEl) return;
  // Clear and re-add
  tabsEl.innerHTML = `<li class="nav-item"><button class="nav-link active" data-round="all">Tutti</button></li>`;
  rounds.forEach(r => {
    tabsEl.innerHTML += `<li class="nav-item"><button class="nav-link" data-round="${r}">G${r}</button></li>`;
  });

  tabsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
      tabsEl.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      this.classList.add('active');
      displayResults(this.dataset.round === 'all' ? null : +this.dataset.round);
    });
  });

  displayResults(null);
}

function displayResults(filterRound) {
  const done = MATCHES.filter(m => m.status === 'done');
  const rounds = [...new Set(done.map(m => m.round))].sort((a,b)=>b-a);
  const container = document.getElementById('resultsContainer');
  if (!container) return;
  container.innerHTML = '';

  const toShow = filterRound ? [filterRound] : rounds;

  toShow.forEach(round => {
    const matches = done.filter(m => m.round === round);
    container.innerHTML += `<div class="giornata-label">Giornata ${round} · ${fmtDate(matches[0].date)}</div>`;
    matches.forEach(m => {
      const homeWin = m.homeGoals > m.awayGoals;
      const awayWin = m.awayGoals > m.homeGoals;
      const draw    = m.homeGoals === m.awayGoals;
      
      // Costruisci la stringa dei marcatori se disponibili
      let homeScorersList = '';
      let awayScorersList = '';
      if (m.scorers) {
        homeScorersList = m.scorers.home ? m.scorers.home.join(', ') : '';
        awayScorersList = m.scorers.away ? m.scorers.away.join(', ') : '';
      }

      container.innerHTML += `
        <div class="match-item">
          <div class="match-team home" style="color:${homeWin?'#fff':'#aaa'}; display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
            <div class="result-team-line home">
              <span>${teamById(m.home).name}</span>
              <img class="result-team-logo" src="${teamById(m.home).logo}" alt="${teamById(m.home).name}">
            </div>
            ${homeScorersList ? `<div style="font-size:0.75rem; color:#fff; opacity:0.85; text-align:right; max-width:180px;">${homeScorersList}</div>` : ''}
          </div>
          <div class="text-center" style="min-width:80px">
            <div class="match-score">${m.homeGoals} - ${m.awayGoals}</div>
            <div class="mt-1">
              ${homeWin?'<span class="result-pill W">V</span><span class="result-pill L ms-1">S</span>':''}
              ${awayWin?'<span class="result-pill L">S</span><span class="result-pill W ms-1">V</span>':''}
              ${draw?'<span class="result-pill D">P</span><span class="result-pill D ms-1">P</span>':''}
            </div>
          </div>
          <div class="match-team away" style="color:${awayWin?'#fff':'#aaa'}; display:flex; flex-direction:column; align-items:flex-start; gap:6px;">
            <div class="result-team-line away">
              <img class="result-team-logo" src="${teamById(m.away).logo}" alt="${teamById(m.away).name}">
              <span>${teamById(m.away).name}</span>
            </div>
            ${awayScorersList ? `<div style="font-size:0.75rem; color:#fff; opacity:0.85; text-align:left; max-width:180px;">${awayScorersList}</div>` : ''}
          </div>
        </div>`;
    });
  });

  if (container.innerHTML === '') {
    container.innerHTML = `<p class="text-white text-center py-4">Nessun risultato disponibile.</p>`;
  }
}

/* ─────────── NAV ACTIVE LINK ─────────── */
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('#mainNav .nav-link, .home-action, .page-home-button, .tfc-nav-brand');
  const pageTitles = {
    classifica: 'Classifica',
    calendario: 'Calendario Playoff',
    risultati: 'Risultati',
    'stats-e-marcatori': 'Statistiche',
    ranking: 'Premi',
    'grafico-andamento': 'Grafico andamento',
    'chi-siamo': 'Chi siamo',
    finale: 'Finale'
  };

  function setActiveLink(sectionId) {
    document.querySelectorAll('#mainNav .nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
    });
  }

  function openPage(sectionId, shouldUpdateHash = true) {
    if (sectionId === 'home') {
      document.body.classList.remove('page-open');
      sections.forEach(section => section.classList.remove('active-page'));
      setActiveLink('home');
      if (shouldUpdateHash) history.pushState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const section = document.getElementById(sectionId);
    if (!section) return;

    document.body.classList.add('page-open');
    sections.forEach(item => item.classList.toggle('active-page', item.id === sectionId));
    setActiveLink(sectionId);
    const pageTitle = document.getElementById('currentPageTitle');
    if (pageTitle) pageTitle.textContent = pageTitles[sectionId] || sectionId;
    if (shouldUpdateHash) history.pushState(null, '', `#${sectionId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const sectionId = link.getAttribute('href').replace('#', '');
      openPage(sectionId);
    });
  });

  window.addEventListener('popstate', () => {
    openPage(window.location.hash.replace('#', '') || 'home', false);
  });

  openPage(window.location.hash.replace('#', '') || 'home', false);
}

/* ─────────── INIT ─────────── */



/* ─────────── GRAFICO E CLASSIFICA LIVE ─────────── */
/* ─────────── GRAFICO E CLASSIFICA LIVE ─────────── */
let tfcChartInstance;

const COLORS = [
  '#C8A84B', '#e63946', '#2dc653', '#4895ef', '#f4a261', 
  '#9b59b6', '#1abc9c', '#e67e22', '#d63384', '#6c757d', 
  '#a2d2ff', '#ccff33'
];

function initTfcChart() {
  const canvas = document.getElementById('tfcChart');
  if (!canvas) return;

  if (typeof Chart === 'undefined') {
    canvas.parentElement.innerHTML = `
      <div class="py-5 text-center text-white-50 small">
        Grafico non disponibile: libreria Chart.js non caricata.
      </div>
    `;
    renderLiveRanking(calcStandings());
    return;
  }

  const standings = calcStandings();
  const maxRound = Math.max(0, ...MATCHES.map(m => m.round));
const labels = ['Inizio'];

for (let i = 1; i <= maxRound; i++) {
  labels.push(`G${i}`);
}

  const datasets = TEAMS.map((team, index) => {
    let cumulativePoints = 0;
    const data = [0]; 

   for (let r = 1; r <= maxRound; r++) {
  const matchesRound = MATCHES.filter(m =>
    m.round === r &&
    (m.home === team.id || m.away === team.id) &&
    m.status === 'done'
  );

  matchesRound.forEach(match => {
    if (match.home === team.id) {
      cumulativePoints += match.homeGoals > match.awayGoals ? 3 : match.homeGoals === match.awayGoals ? 1 : 0;
    } else {
      cumulativePoints += match.awayGoals > match.homeGoals ? 3 : match.homeGoals === match.awayGoals ? 1 : 0;
    }
  });

  data.push(cumulativePoints);
}

    return {
      label: team.name,
      data: data,
      borderColor: COLORS[index % COLORS.length],
      backgroundColor: COLORS[index % COLORS.length],
      tension: 0.4,
      borderWidth: 2,
      pointRadius: 3,
      hidden: false 
    };
  });

  const ctx = canvas.getContext('2d');
  tfcChartInstance = new Chart(ctx, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: 'bottom',
          labels: { color: '#aaa', font: { size: 10 }, usePointStyle: true }
        }
      },
      scales: {
        y: { grid: { color: '#2a2a2a' }, ticks: { color: '#666' }, beginAtZero: true },
        x: { grid: { display: false }, ticks: { color: '#666' } }
      }
    }
  });

  renderLiveRanking(standings);
}

// CORREZIONE QUI: Aggiunto 'e' come parametro per evitare la linea su 'event'
function filterChart(type, e) {
  if (!tfcChartInstance) return;

  const standings = calcStandings();
  const top5Ids = standings.slice(0, 5).map(s => s.id);
  const bottom5Ids = standings.slice(-5).map(s => s.id);

  tfcChartInstance.data.datasets.forEach((dataset) => {
    const team = TEAMS.find(t => t.name === dataset.label);
    if (!team) return;
    if (type === 'all') dataset.hidden = false;
    else if (type === 'top5') dataset.hidden = !top5Ids.includes(team.id);
    else if (type === 'bottom5') dataset.hidden = !bottom5Ids.includes(team.id);
  });
  
  tfcChartInstance.update();
  
  // Update active button UI 
  // CORREZIONE: Usiamo l'ID corretto della sezione senza spazi
  const container = document.getElementById('grafico-andamento');
  if (container) {
    container.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
  }
  
  // Usiamo 'e.target' invece di 'event.target'
  if (e && e.target) {
    e.target.classList.add('active');
  }
}

function renderLiveRanking(standings) {
  const container = document.getElementById('liveRankingContainer');
  if(!container) return;
  container.innerHTML = '';
  
  standings.forEach((s, i) => {
    const maxPts = standings[0].pts || 1;
    const width = (s.pts / maxPts) * 100;
    const color = COLORS[(s.id - 1) % COLORS.length];

    container.innerHTML += `
      <div class="mb-3">
        <div class="d-flex justify-content-between small mb-1">
          <span><strong class="text-gold me-2">${i+1}</strong> ${s.name}</span>
          <span class="fw-bold">${s.pts}</span>
        </div>
        <div class="progress" style="height: 6px; background: #1a1a1a; border-radius: 10px;">
          <div class="progress-bar" style="width: ${width}%; background-color: ${color}; transition: width 1s ease;"></div>
        </div>
      </div>
    `;
  });
}

/* ─────────── INIT GENERALE ─────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Verifica localStorage all'inizio
  if (!isLocalStorageAvailable()) {
    console.warn('⚠️ Attenzione: localStorage non disponibile.');
  } else {
    console.log('✓ localStorage disponibile come backup.');
  }

  // Verifica Firebase
  const firebaseDbUrl = getFirebaseDbUrl();
  if (firebaseDbUrl) {
    console.log('🔥 Connessione a Firebase:', firebaseDbUrl);
  }

  renderRanking();
  renderCalendar();
  renderResults();
  initNavHighlight();
  initTfcChart(); 
  renderScorers();
  initScorerSearch();
  renderQuickStats();
  renderHomeStats();
  renderPredictions();
  initPredictionVotes();

  // AVVIO DEL LISTENER FIREBASE IN TEMPO REALE
  startFirebaseListener();

  // SINCRONIZZAZIONE TRA FINESTRE/SCHEDE (fallback)
  window.addEventListener('storage', (event) => {
    if (event.key === PREDICTION_STORAGE_KEY) {
      console.log('📢 Pronostici aggiornati da un\'altra finestra!');
      renderPredictions();
    }
  });
});
