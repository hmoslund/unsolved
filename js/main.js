/* ==========================================================================
   Unsolved — main.js
   Game data, rendering, case-file modal, and mock checkout flow.
   ========================================================================== */

const games = [
  {
    id: 'velvet-room',
    langKey: 'game.velvetRoom',
    badge: '1960s Copenhagen',
    title: 'The Velvet Room Murders',
    players: '2–6 players',
    time: '90–120 min',
    price: '$29',
    story: 'A jazz singer is found behind the curtains of Copenhagen’s most famous 1960s club. The police file went cold in 1967. Now a box of matchbooks, ticket stubs, and a handwritten setlist has surfaced. Who silenced the Velvet Room — and why was the back door left unlocked?',
    contents: [
      'Case overview & timeline',
      '6 witness statements',
      'Club floor plan map',
      'Setlist with coded annotations',
      'Police evidence photos',
      'Sealed solution envelope'
    ]
  },
  {
    id: 'cairo-antiquities',
    langKey: 'game.cairoAntiquities',
    badge: 'Artifact hunt',
    title: 'The Cairo Antiquities Affair',
    players: '2–6 players',
    time: '90–120 min',
    price: '$34',
    story: 'A priceless scarab vanishes from a British museum crate shipped from Cairo in 1958. Customs stamps, shipping manifests, and a cracked photo of a bazaar stall are your only leads. Follow the red string from dock to dig site before the trail goes cold forever.',
    contents: [
      'Shipping manifest & customs log',
      'Cairo bazaar photo',
      'Museum acquisition letter',
      'Antique map of the dig site',
      'Suspect dossiers',
      'Sealed solution envelope'
    ]
  },
  {
    id: 'brighton-pier',
    langKey: 'game.brightonPier',
    badge: 'British seaside',
    title: 'The Brighton Pier Paradox',
    players: '2–6 players',
    time: '75–100 min',
    price: '$27',
    story: 'A fortune teller vanishes from the Brighton Pier during the 1963 season. A salt-stained diary, a handful of arcade tokens, and a torn ticket point to the amusement arcade — but nothing adds up. The sea air has washed away most of the evidence. Can you piece it back together?',
    contents: [
      'Brighton Pier map',
      'Fortune teller’s diary',
      'Arcade token collection',
      'Weather log for summer 1963',
      'Police notebook pages',
      'Sealed solution envelope'
    ]
  },
  {
    id: 'alpine-chalet',
    langKey: 'game.alpineChalet',
    badge: 'Locked-room cipher',
    title: 'The Alpine Chalet Cipher',
    players: '2–6 players',
    time: '100–130 min',
    price: '$32',
    story: 'A ski lodge in the Alps, January 1961. A guest is found dead in a locked room with the windows barred from the inside. A cipher wheel, a ski-pass ledger, and a note in an unknown code sit on the desk. Someone on the mountain knows more than they’re saying.',
    contents: [
      'Chalet floor plan',
      'Cipher wheel cutout',
      'Ski-pass ledger',
      'Encrypted note & key',
      'Guest statements',
      'Sealed solution envelope'
    ]
  },
  {
    id: 'harbor-lights',
    langKey: 'game.harborLights',
    badge: 'Dockside smuggling',
    title: 'The Harbor Lights Conspiracy',
    players: '2–6 players',
    time: '90–120 min',
    price: '$31',
    story: 'Night watchman disappears from Pier 9 in 1965. Shipping logs show cargo that never arrived, a red string connects a warehouse photo to a map pin, and a single cigarette butt holds a lipstick mark. The docks are full of secrets — and someone wants them to stay submerged.',
    contents: [
      'Pier 9 shipping map',
      'Harbor watchman’s log',
      'Warehouse evidence photos',
      'Cargo manifest discrepancies',
      'Suspect alibi cards',
      'Sealed solution envelope'
    ]
  }
];

/* ---- Render game cards ---- */
const gamesGrid = document.getElementById('games-grid');

function renderGames() {
  if (!gamesGrid) return;
  gamesGrid.innerHTML = games.map(game => `
    <article class="game-card" data-game-id="${game.id}">
      <div class="game-card-visual">
        <div class="red-string-wrap">
          <svg class="red-string" viewBox="0 0 200 200" preserveAspectRatio="none">
            <path d="M 20 160 Q 100 20 180 160" fill="none" stroke="var(--red-string)" stroke-width="3" stroke-dasharray="6 4" />
          </svg>
          <img src="assets/images/case-photo.svg" alt="Evidence photo" class="evidence-photo" />
          <img src="assets/images/map-snippet.svg" alt="Map snippet" class="map-snippet" />
        </div>
      </div>
      <div class="game-card-body">
        <div class="game-meta">
          <span>${game.players}</span>
          <span>•</span>
          <span>${game.time}</span>
        </div>
        <h3>${game.title}</h3>
        <p>${game.story}</p>
        <div class="game-card-footer">
          <div class="game-price">${game.price}</div>
          <button class="btn btn-primary" data-game-id="${game.id}" data-i18n="modal.buy">Purchase case file</button>
        </div>
      </div>
    </article>
  `).join('');

  // Attach click handlers to open case modal
  gamesGrid.querySelectorAll('[data-game-id]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') openCaseModal(e.target.getAttribute('data-game-id'));
    });
  });
}
/* ---- Case file modal ---- */
const caseModal = document.getElementById('case-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalClose = document.getElementById('modal-close');
const modalTitle = document.getElementById('modal-title');
const modalBadge = document.getElementById('modal-badge');
const modalMeta = document.getElementById('modal-meta');
const modalStory = document.getElementById('modal-story');
const modalContents = document.getElementById('modal-contents');
const modalPrice = document.getElementById('modal-price');
const modalBuyBtn = document.getElementById('modal-buy-btn');

let selectedGame = null;

function openCaseModal(gameId) {
  selectedGame = games.find(g => g.id === gameId);
  if (!selectedGame || !caseModal) return;

  modalTitle.textContent = selectedGame.title;
  modalBadge.textContent = selectedGame.badge;
  modalMeta.textContent = `${selectedGame.players} · ${selectedGame.time}`;
  modalStory.textContent = selectedGame.story;
  modalPrice.textContent = selectedGame.price;

  modalContents.innerHTML = selectedGame.contents.map(c => `<li>${c}</li>`).join('');

  caseModal.classList.add('open');
  caseModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCaseModal() {
  if (!caseModal) return;
  caseModal.classList.remove('open');
  caseModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  selectedGame = null;
}

if (modalClose) modalClose.addEventListener('click', closeCaseModal);
if (modalBackdrop) modalBackdrop.addEventListener('click', closeCaseModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && caseModal && caseModal.classList.contains('open')) {
    closeCaseModal();
  }
});

/* ---- Mock checkout ---- */
const checkoutModal = document.getElementById('checkout-modal');
const checkoutBackdrop = document.getElementById('checkout-backdrop');
const checkoutClose = document.getElementById('checkout-close');
const checkoutOk = document.getElementById('checkout-ok');
const checkoutTitle = document.getElementById('checkout-title');
const checkoutMessage = document.getElementById('checkout-message');

if (modalBuyBtn) {
  modalBuyBtn.addEventListener('click', () => {
    if (!selectedGame) return;
    closeCaseModal();
    checkoutTitle.textContent = selectedGame.title;
    checkoutMessage.textContent = `Your case file “${selectedGame.title}” is on its way. Check your mailbox — the clues arrive in a sealed envelope.`;
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
}

function closeCheckoutModal() {
  if (!checkoutModal) return;
  checkoutModal.classList.remove('open');
  checkoutModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (checkoutClose) checkoutClose.addEventListener('click', closeCheckoutModal);
if (checkoutBackdrop) checkoutBackdrop.addEventListener('click', closeCheckoutModal);
if (checkoutOk) checkoutOk.addEventListener('click', closeCheckoutModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && checkoutModal && checkoutModal.classList.contains('open')) {
    closeCheckoutModal();
  }
});

/* ---- Mobile nav toggle ---- */
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

/* ---- Init ---- */
function init() {
  renderGames();
  initI18n();
}

init();