// Animal Go-Stop Mapping
const animalCardCounts = {
    '01_gwang.jpg': 1,
    '02_yul.jpg': 1,
    '04_yul.jpg': 1,
    '05_yul.jpg': 0,
    '06_yul.jpg': 2,
    '07_yul.jpg': 3,
    '08_yul.jpg': 3,
    '10_yul.jpg': 1,
    '11_gwang.jpg': 1,
    '12_gwang.jpg': 2,
    '12_yul.jpg': 1,
    'double_pi_1.jpg': 2,
    'double_pi_2.jpg': 2,
    'double_pi_3.jpg': 2
};

// Define all 48 cards
const hwatuDeckSpecs = [
    { id: 1, month: 1, type: "gwang", name: "1월 광" },
    { id: 2, month: 1, type: "pi_1", name: "1월 피1" },
    { id: 3, month: 1, type: "pi_2", name: "1월 피2" },
    { id: 4, month: 1, type: "tti", name: "1월 홍단" },
    { id: 5, month: 2, type: "pi_1", name: "2월 피1" },
    { id: 6, month: 2, type: "pi_2", name: "2월 피2" },
    { id: 7, month: 2, type: "tti", name: "2월 홍단" },
    { id: 8, month: 2, type: "yul", name: "2월 열끝(매조)" },
    { id: 9, month: 3, type: "gwang", name: "3월 광" },
    { id: 10, month: 3, type: "pi_1", name: "3월 피1" },
    { id: 11, month: 3, type: "pi_2", name: "3월 피2" },
    { id: 12, month: 3, type: "tti", name: "3월 홍단" },
    { id: 13, month: 4, type: "pi_1", name: "4월 피1" },
    { id: 14, month: 4, type: "pi_2", name: "4월 피2" },
    { id: 15, month: 4, type: "tti", name: "4월 초단" },
    { id: 16, month: 4, type: "yul", name: "4월 열끝(흑싸리)" },
    { id: 17, month: 5, type: "pi_1", name: "5월 피1" },
    { id: 18, month: 5, type: "pi_2", name: "5월 피2" },
    { id: 19, month: 5, type: "tti", name: "5월 초단" },
    { id: 20, month: 5, type: "yul", name: "5월 열끝(난초)" },
    { id: 21, month: 6, type: "pi_1", name: "6월 피1" },
    { id: 22, month: 6, type: "pi_2", name: "6월 피2" },
    { id: 23, month: 6, type: "tti", name: "6월 청단" },
    { id: 24, month: 6, type: "yul", name: "6월 열끝(모란)" },
    { id: 25, month: 7, type: "pi_1", name: "7월 피1" },
    { id: 26, month: 7, type: "pi_2", name: "7월 피2" },
    { id: 27, month: 7, type: "tti", name: "7월 초단" },
    { id: 28, month: 7, type: "yul", name: "7월 열끝(홍싸리)" },
    { id: 29, month: 8, type: "gwang", name: "8월 광" },
    { id: 30, month: 8, type: "pi_1", name: "8월 피1" },
    { id: 31, month: 8, type: "pi_2", name: "8월 피2" },
    { id: 32, month: 8, type: "yul", name: "8월 열끝(고도리)" },
    { id: 33, month: 9, type: "pi_1", name: "9월 피1" },
    { id: 34, month: 9, type: "pi_2", name: "9월 피2" },
    { id: 35, month: 9, type: "tti", name: "9월 청단" },
    { id: 36, month: 9, type: "yul", name: "9월 열끝(쌍피가능)" },
    { id: 37, month: 10, type: "pi_1", name: "10월 피1" },
    { id: 38, month: 10, type: "pi_2", name: "10월 피2" },
    { id: 39, month: 10, type: "tti", name: "10월 청단" },
    { id: 40, month: 10, type: "yul", name: "10월 열끝" },
    { id: 41, month: 11, type: "gwang", name: "11월 광" },
    { id: 42, month: 11, type: "kasu", name: "11월 쌍피" },
    { id: 43, month: 11, type: "pi_1", name: "11월 피1" },
    { id: 44, month: 11, type: "pi_2", name: "11월 피2" },
    { id: 45, month: 12, type: "gwang", name: "12월 비광" },
    { id: 46, month: 12, type: "kasu", name: "12월 쌍피" },
    { id: 47, month: 12, type: "tti", name: "12월 비띠" },
    { id: 48, month: 12, type: "yul", name: "12월 열끝(비도리)" },
    { id: 49, month: 0, type: "bonus", name: "보너스 쌍피1" },
    { id: 50, month: 0, type: "bonus", name: "보너스 쌍피2" },
    { id: 51, month: 0, type: "bonus", name: "보너스 쌍피3" }
];

// Add image paths to specs
const fullDeck = hwatuDeckSpecs.map(card => {
    let typeName = card.type;
    let imgSrc = "";
    if (typeName === "bonus") {
        const bonusIdx = card.id - 48; // 49 -> 1, 50 -> 2, 51 -> 3
        imgSrc = `real_cards/double_pi_${bonusIdx}.jpg`;
    } else {
        imgSrc = `real_cards/${String(card.month).padStart(2, '0')}_${typeName}.jpg`;
    }
    return {
        ...card,
        imgSrc: imgSrc
    };
});

// Persistent Game State (Wager and Turn)
let playerMoney = 50000;
let com1Money = 50000;
let com2Money = 50000;
let lastWinnerIndex = 0; // 0: Player, 1: Com1, 2: Com2

// Game State
let deck = [];
let players = [
    {
        name: 'player',
        hand: [],
        collected: { gwang: [], yul: [], tti: [], pi: [] },
        money: 50000,
        multiplier: 1,
        goCount: 0,
        shook: false,
        shakenMonths: [],
        emptyTurns: 0,
        animals: 0,
        animalBonusPaid: 0
    },
    {
        name: 'com1',
        hand: [],
        collected: { gwang: [], yul: [], tti: [], pi: [] },
        money: 50000,
        multiplier: 1,
        goCount: 0,
        shook: false,
        shakenMonths: [],
        emptyTurns: 0,
        animals: 0,
        animalBonusPaid: 0
    },
    {
        name: 'com2',
        hand: [],
        collected: { gwang: [], yul: [], tti: [], pi: [] },
        money: 50000,
        multiplier: 1,
        goCount: 0,
        shook: false,
        shakenMonths: [],
        emptyTurns: 0,
        animals: 0,
        animalBonusPaid: 0
    }
];

let floorCards = [];
let currentTurnIndex = null; // 0, 1, or 2
let isDealing = false;

// DOM Elements
const deckCountEl = document.getElementById('deck-count');
const floorAreaEl = document.getElementById('floor-area');
const btnDeal = document.getElementById('btn-deal');

// Map player indices to their DOM containers
const playerAreas = [
    document.getElementById('player-area'),
    document.getElementById('computer1-area'),
    document.getElementById('computer2-area')
];

const handEls = [
    document.getElementById('player-hand'),
    document.getElementById('com1-hand'),
    document.getElementById('com2-hand')
];

const scoreEls = [
    document.getElementById('player-score'),
    document.getElementById('com1-score'),
    document.getElementById('com2-score')
];

const moneyEls = [
    document.getElementById('player-money'),
    document.getElementById('com1-money'),
    document.getElementById('com2-money')
];

const goBadgeEls = [
    document.getElementById('player-go-count'),
    document.getElementById('com1-go-count'),
    document.getElementById('com2-go-count')
];

const shakeBadgeEls = [
    document.getElementById('player-shake-badge'),
    document.getElementById('com1-shake-badge'),
    document.getElementById('com2-shake-badge')
];

const bombBadgeEls = [
    document.getElementById('player-bomb-badge'),
    document.getElementById('com1-bomb-badge'),
    document.getElementById('com2-bomb-badge')
];


// Initialize Game
function initGame() {
    console.log("[DEBUG] initGame called");
    deck = [...fullDeck];
    players.forEach(p => {
        p.hand = [];
        p.collected = { gwang: [], yul: [], tti: [], pi: [] };
        p.multiplier = 1;
        p.goCount = 0;
        p.shook = false;
        p.shakenMonths = [];
        p.emptyTurns = 0;
        p.animals = 0;
        p.animalBonusPaid = 0;
        p.maxScore = 0;
    });

    currentTurnIndex = null;
    isDealing = false;
    window.waitingForGiri = false;

    // Turn context variables to detect events like ttaddak (따닥)
    window.turnContext = {
        playedCard: null,
        matchedFloorCards: [],
        potentialHandCapture: []
    };

    // Clear DOM and State
    floorCards = [];
    handEls.forEach(el => el.innerHTML = '');
    floorAreaEl.innerHTML = '';

    goBadgeEls.forEach(el => {
        if (el) { el.style.display = 'none'; el.innerText = ''; }
    });

    shakeBadgeEls.forEach(el => {
        if (el) el.style.display = 'none';
    });

    bombBadgeEls.forEach(el => {
        if (el) el.style.display = 'none';
    });

    moneyEls[0].innerText = playerMoney.toLocaleString();
    moneyEls[1].innerText = com1Money.toLocaleString();
    moneyEls[2].innerText = com2Money.toLocaleString();

    updateDeckCount();
    updateScoreUI();
}

function renderMiniCards(container, cards, points = 0) {
    let imgContainer = container.querySelector('.mini-cards');
    if (!imgContainer) return;

    imgContainer.innerHTML = '';

    const containerWidth = imgContainer.clientWidth || 100;
    const cardWidth = 25;
    const count = cards.length;

    // Calculate dynamic offset. Base is 15px, but shrink if needed to fit.
    let offset = 15;
    if (count > 1) {
        const availableSpace = containerWidth - cardWidth;
        const requiredOffset = availableSpace / (count - 1);
        offset = Math.min(15, requiredOffset);
        // Ensure some minimum visibility (at least 8px)
        if (offset < 8) offset = 8;
    }

    cards.forEach((c, idx) => {
        let img = document.createElement('img');
        img.src = c.imgSrc;
        img.className = 'mini-card-img';
        img.style.left = `${idx * offset}px`;
        imgContainer.appendChild(img);
    });

    let countSpan = container.querySelector('.count');
    if (countSpan) countSpan.innerText = points;
}

function updateScoreUI() {
    players.forEach((p, index) => {
        const area = playerAreas[index];
        const breakdown = calculateScore(p.collected, index);

        renderMiniCards(area.querySelector('.gwang-group'), p.collected.gwang, breakdown.gwang);
        renderMiniCards(area.querySelector('.yul-group'), p.collected.yul, breakdown.yul);
        renderMiniCards(area.querySelector('.tti-group'), p.collected.tti, breakdown.tti);
        renderMiniCards(area.querySelector('.pi-group'), p.collected.pi, breakdown.pi);

        let scoreText = breakdown.total;
        if (breakdown.multiplierObj > 1) {
            scoreText += ` (x${breakdown.multiplierObj})`;
        }
        scoreEls[index].innerText = scoreText;
        updateJokboBadges(index, breakdown);
    });
}

function updateJokboBadges(playerIndex, breakdown) {
    const containerId = (playerIndex === 0) ? 'player-jokbo-status' :
        (playerIndex === 1) ? 'com1-jokbo-status' : 'com2-jokbo-status';
    const container = document.getElementById(containerId);
    if (!container) return;

    // In 3-player, any opponent having the card blocks the jokbo
    const opponents = players.filter((_, idx) => idx !== playerIndex);

    const godoriBlocked = opponents.some(opp => opp.collected.yul.some(c => [2, 4, 8].includes(c.month)));
    const hongdanBlocked = opponents.some(opp => opp.collected.tti.some(c => [1, 2, 3].includes(c.month)));
    const chodanBlocked = opponents.some(opp => opp.collected.tti.some(c => [4, 5, 7].includes(c.month)));
    const cheongdanBlocked = opponents.some(opp => opp.collected.tti.some(c => [6, 9, 10].includes(c.month)));

    const items = [
        { key: 'godori', count: breakdown.godoriCount, label: '고도리', blocked: godoriBlocked },
        { key: 'hongdan', count: breakdown.hongdanCount, label: '홍단', blocked: hongdanBlocked },
        { key: 'chodan', count: breakdown.chodanCount, label: '초단', blocked: chodanBlocked },
        { key: 'cheongdan', count: breakdown.cheongdanCount, label: '청단', blocked: cheongdanBlocked }
    ];

    items.forEach(item => {
        const badgeEl = container.querySelector(`.jokbo-badge.${item.key}`);
        if (badgeEl) {
            console.log(`[JOKBO DEBUG] Player ${playerIndex} - ${item.key}: count = ${item.count}, blocked = ${item.blocked}`);
            if (item.count === 3) {
                badgeEl.classList.remove('emergency');
                badgeEl.classList.add('active');
                badgeEl.innerText = item.label;
                badgeEl.style.cssText = 'display: inline-block !important;';
            } else if (item.count === 2 && !item.blocked) {
                badgeEl.classList.remove('active');
                badgeEl.classList.add('emergency');
                badgeEl.innerText = `${item.label} 비상!`;
                badgeEl.style.cssText = 'display: inline-block !important; background-color: #ff0000; padding: 2px 8px; border-radius: 4px; box-shadow: 0 0 10px red; margin-bottom: 2px;';
            } else {
                badgeEl.classList.remove('active', 'emergency');
                badgeEl.style.display = 'none';
            }
        }
    });
}

// Basic Score Calculation (simplified for this phase)
function calculateScore(collected, playerIndex) {
    // Helper function to calculate points for a specific configuration of types
    function getBaseScore(currentCollected) {
        let breakdown = {
            total: 0, gwang: 0, yul: 0, tti: 0, pi: 0,
            piCount: 0, gwangCount: 0,
            godoriCount: 0, godori: 0,
            hongdanCount: 0, hongdan: 0,
            chodanCount: 0, chodan: 0,
            cheongdanCount: 0, cheongdan: 0,
            yulCount: 0, ttiCount: 0,
            goPoints: 0, multiplierObj: 1
        };

        // Gwang (광)
        let gwangCount = currentCollected.gwang.length;
        let hasBiGwang = currentCollected.gwang.some(c => c.month === 12);
        if (gwangCount === 5) breakdown.gwang = 15;
        else if (gwangCount === 4) breakdown.gwang = 4;
        else if (gwangCount === 3) breakdown.gwang = (hasBiGwang ? 2 : 3);
        breakdown.gwangCount = gwangCount;

        // Yul (열끝)
        // Rule: Each defined Yul card counts as 1 for the 5-card point rule.
        // Independent of the "animal count" used for the A-ssa! bonus.
        let yulCount = currentCollected.yul.length;

        if (yulCount >= 5) breakdown.yul = yulCount - 4;
        breakdown.yulCount = yulCount;

        // Godori
        let godoriComp = [2, 4, 8].filter(m => currentCollected.yul.some(c => c.month === m));
        breakdown.godoriCount = godoriComp.length;
        if (breakdown.godoriCount === 3) {
            breakdown.yul += 5;
            breakdown.godori = 5;
        }

        // Tti (띠)
        let ttiCount = currentCollected.tti.length;
        if (ttiCount >= 5) breakdown.tti = ttiCount - 4;
        breakdown.ttiCount = ttiCount;

        // Hongdan, Chodan, Cheongdan
        const hComp = [1, 2, 3].filter(m => currentCollected.tti.some(c => c.month === m));
        breakdown.hongdanCount = hComp.length;
        if (breakdown.hongdanCount === 3) { breakdown.tti += 3; breakdown.hongdan = 3; }

        const cComp = [4, 5, 7].filter(m => currentCollected.tti.some(c => c.month === m));
        breakdown.chodanCount = cComp.length;
        if (breakdown.chodanCount === 3) { breakdown.tti += 3; breakdown.chodan = 3; }

        const chComp = [6, 9, 10].filter(m => currentCollected.tti.some(c => c.month === m));
        breakdown.cheongdanCount = chComp.length;
        if (breakdown.cheongdanCount === 3) { breakdown.tti += 3; breakdown.cheongdan = 3; }

        // Pi (피)
        let piCount = 0;
        currentCollected.pi.forEach(c => {
            // kasu(쌍피), bonus(보너스), 9월 국진(열끝)은 2장으로 계산
            if (c.type === 'kasu' || c.type === 'bonus' || (c.month === 9 && c.type === 'yul')) {
                piCount += 2;
            } else {
                piCount += 1;
            }
        });
        if (piCount >= 10) breakdown.pi = piCount - 9;
        breakdown.piCount = piCount;

        const p = players[playerIndex];
        const ownerGoCount = p.goCount;
        let goPoints = 0;
        if (ownerGoCount === 1) goPoints = 1;
        else if (ownerGoCount >= 2) goPoints = 2;
        breakdown.goPoints = goPoints;

        breakdown.total = breakdown.gwang + breakdown.yul + breakdown.tti + breakdown.pi + goPoints;
        const baseTotal = breakdown.total;

        // Multipliers: Only apply if base score is 3 or more
        let totalMult = p.multiplier;
        if (ownerGoCount >= 3) totalMult *= Math.pow(2, ownerGoCount - 2);

        breakdown.multiplierObj = totalMult;

        if (baseTotal >= 3) {
            breakdown.total = baseTotal * totalMult;
        } else {
            // Raw score is below 3, don't multiply total (but keep multiplier for display)
            breakdown.total = baseTotal;
        }

        return breakdown;
    }

    const kiku = collected.yul.find(c => c.month === 9);
    if (!kiku) {
        return getBaseScore(collected);
    }

    // Option A: 9-month is an Animal (default position in yul array)
    let scoreA = getBaseScore(collected);

    // Option B: 9-month is a Double Pi
    let altCollected = {
        gwang: [...collected.gwang],
        tti: [...collected.tti],
        yul: collected.yul.filter(c => c.id !== kiku.id),
        pi: [...collected.pi, kiku]
    };
    let scoreB = getBaseScore(altCollected);

    return scoreA.total >= scoreB.total ? scoreA : scoreB;
}

// Fisher-Yates Shuffle Algorithm
function shuffleDeck() {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
}

function updateDeckCount() {
    deckCountEl.innerText = deck.length;
}

// Create Card Element for DOM
function createCardElement(card, isHidden = false, onClickCallback = null) {
    const img = document.createElement('img');
    img.className = 'card-img';
    if (isHidden) {
        // Transparent PNG or red background is handled by CSS, but we can set a dummy src or keep it empty
        // For actual implementation, we might use a dedicated 'back.png' if available. Here we rely on CSS background color.
        img.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; // transparent 1x1 pixel
    } else {
        img.src = card.imgSrc;
        img.alt = card.name;
        img.title = card.name;
    }
    img.dataset.id = card.id;

    if (onClickCallback && !isHidden) {
        img.addEventListener('click', () => onClickCallback(card));
    }

    return img;
}

// Render the arrays to DOM
function renderBoard() {
    // Always ensure hands are sorted by month for consistent UI
    players.forEach(p => p.hand.sort((a, b) => a.month - b.month));

    players.forEach((p, index) => {
        const handEl = handEls[index];
        handEl.innerHTML = '';
        p.hand.forEach((card, cardIdx) => {
            let clickable = null;
            const isHuman = (index === 0);
            if (isHuman && currentTurnIndex === 0 && !isDealing) {
                clickable = (card.type === 'bonus') ? (c => handlePlayBonusCard(c, 0)) : handlePlayerPlayCard;
            }
            const cardEl = createCardElement(card, !isHuman, clickable); // Hidden for computers
            cardEl.style.zIndex = cardIdx;
            if (isHuman && currentTurnIndex === 0) cardEl.classList.add('playable');
            if (isHuman && card.type === 'bonus' && currentTurnIndex === 0) cardEl.classList.add('bonus-card');
            handEl.appendChild(cardEl);
        });
    });

    floorAreaEl.innerHTML = '';
    // Regular floor cards
    floorCards.forEach(card => {
        const cardEl = createCardElement(card);
        floorAreaEl.appendChild(cardEl);
    });

    // PENDING CAPTURES (Delayed movement)
    if (window.turnContext && window.turnContext.potentialHandCapture.length > 0) {
        window.turnContext.potentialHandCapture.forEach((card, idx) => {
            const cardEl = createCardElement(card);
            cardEl.classList.add('pending-capture');
            // Offset slightly to show overlapping
            cardEl.style.marginLeft = idx > 0 ? "-40px" : "10px";
            floorAreaEl.appendChild(cardEl);
        });
    }

    updateDeckCount();
    updateScoreUI();

    // Highlight deck if clickable or if manual empty turn is available
    const deckEl = document.getElementById('deck');
    if (currentTurnIndex === 0 && (window.waitingForGiri || players[0].emptyTurns > 0)) {
        deckEl.classList.add('clickable-deck');
    } else {
        deckEl.classList.remove('clickable-deck');
    }

    // 흔들기 기능 활성화 검사
    checkShakeAvailability();

    // Highlight turn visually
    playerAreas.forEach((area, index) => {
        area.classList.toggle('active-turn', currentTurnIndex === index);
    });

    if (currentTurnIndex === 0) {
        checkShakeAvailability();
    }
}

function checkShakeAvailability() {
    const btnShake = document.getElementById('btn-shake');
    const p = players[0];
    if (currentTurnIndex === 0 && !p.shook && !isDealing) {
        let shakeMonth = -1;
        for (let i = 1; i <= 12; i++) {
            if (p.hand.filter(c => c.month === i).length === 3) {
                shakeMonth = i;
                break;
            }
        }

        if (shakeMonth !== -1) {
            const floorMatch = floorCards.some(fc => fc.month === shakeMonth);
            if (!floorMatch) {
                btnShake.style.display = 'block';
                btnShake.dataset.month = shakeMonth;
            } else {
                btnShake.style.display = 'none';
            }
        } else {
            btnShake.style.display = 'none';
        }
    } else {
        btnShake.style.display = 'none';
    }
}

function executeShake(ownerIndex, month) {
    const p = players[ownerIndex];
    p.shook = true;
    p.multiplier *= 2;
    p.shakenMonths.push(month);

    if (ownerIndex === 0) {
        document.getElementById('btn-shake').style.display = 'none';
    }

    let badge = shakeBadgeEls[ownerIndex];
    if (badge) badge.style.display = 'inline-block';

    showShakeCards(ownerIndex, month);
    showEventAlert('흔들기!', ownerIndex === 0 ? 'player' : 'com');
}

function showShakeCards(ownerIndex, month) {
    const overlay = document.getElementById('shake-overlay');
    const container = document.getElementById('shake-cards');
    container.innerHTML = '';

    const p = players[ownerIndex];
    const cards = p.hand.filter(c => c.month === month);

    cards.forEach(card => {
        const img = document.createElement('img');
        img.src = card.imgSrc;
        img.className = 'card-img';
        img.style.width = '80px';
        img.style.height = '128px';
        container.appendChild(img);
    });

    overlay.style.display = 'flex';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 1500);
}

function showBombCards(owner, cards) {
    const overlay = document.getElementById('bomb-overlay');
    const container = document.getElementById('bomb-cards');
    container.innerHTML = '';

    cards.forEach(card => {
        const img = document.createElement('img');
        img.src = card.imgSrc;
        img.className = 'card-img';
        img.style.width = '80px';
        img.style.height = '128px';
        container.appendChild(img);
    });

    overlay.style.display = 'flex';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 1500);
}

// Deal Cards (Standard rule: 10 to each player, 8 to floor)
async function dealCards() {
    console.log("[DEBUG] dealCards started");
    isDealing = true;
    initGame();
    shuffleDeck();
    btnDeal.style.display = 'none'; // Hide deal button after dealing

    // Dealing sequence for 3 players:
    // 6 to floor, 7 to each player (total 27 cards)
    // Common sequence: Floor(3) -> P1(4) -> P2(4) -> P3(4) -> Floor(3) -> P1(3) -> P2(3) -> P3(3)

    // Determine player order starting from dealer
    const order = [lastWinnerIndex, (lastWinnerIndex + 1) % 3, (lastWinnerIndex + 2) % 3];

    const dealingSequence = [
        { dest: floorCards, count: 3, label: 'floor' },
        { dest: players[order[0]].hand, count: 4, label: 'p1' },
        { dest: players[order[1]].hand, count: 4, label: 'p2' },
        { dest: players[order[2]].hand, count: 4, label: 'p3' },
        { dest: floorCards, count: 3, label: 'floor' },
        { dest: players[order[0]].hand, count: 3, label: 'p1' },
        { dest: players[order[1]].hand, count: 3, label: 'p2' },
        { dest: players[order[2]].hand, count: 3, label: 'p3' }
    ];

    // Deal sequentially with 0.2s interval per card for faster dealing
    for (let i = 0; i < dealingSequence.length; i++) {
        let step = dealingSequence[i];
        for (let j = 0; j < step.count; j++) {
            let cardObj = deck.shift();
            step.dest.push(cardObj);

            if (window.playCardSound) window.playCardSound();
            renderBoardDealingPhase();
            await new Promise(r => setTimeout(r, 200));
        }
    }

    // Sort hands by month for easier viewing
    players.forEach(p => p.hand.sort((a, b) => a.month - b.month));
    // Group floor cards by month
    floorCards.sort((a, b) => a.month - b.month);

    await handleFloorBonusCards();

    if (checkChongtong()) {
        isDealing = false;
        renderBoard();
        return;
    }

    currentTurnIndex = lastWinnerIndex;
    isDealing = false;

    renderBoard();

    // If Com is dealer, trigger com's turn
    if (currentTurnIndex !== 0) {
        setTimeout(playComTurn, 1000);
    }
}

async function handleFloorBonusCards() {
    let bonusOnFloor = floorCards.filter(c => c.type === 'bonus');
    if (bonusOnFloor.length === 0) return;

    // The dealer (lastWinnerIndex) gets the floor bonus cards
    const dealerIdx = lastWinnerIndex;
    const targetCollection = players[dealerIdx].collected;

    for (let card of bonusOnFloor) {
        // Move to collection
        targetCollection.pi.push(card);
        // Remove from floor
        floorCards = floorCards.filter(c => c.id !== card.id);

        // Replace from deck
        if (deck.length > 0) {
            let replacement = deck.shift();
            floorCards.push(replacement);
        }

        showEventAlert('아싸! 뽀너스', (dealerIdx === 0 ? 'player' : 'com'));
        if (window.playCardSound) window.playCardSound();
        renderBoard();
        await new Promise(r => setTimeout(r, 600));
    }

    // Check if new cards are also bonus cards (recursive-ish check)
    if (floorCards.some(c => c.type === 'bonus')) {
        await handleFloorBonusCards();
    }
}

// Chongtong (총통) Logic
function checkChongtong() {
    for (let pIdx = 0; pIdx < players.length; pIdx++) {
        let p = players[pIdx];
        for (let i = 1; i <= 12; i++) {
            if (p.hand.filter(c => c.month === i).length === 4) {
                handleChongtong(pIdx, i);
                return true;
            }
        }
    }
    return false;
}

function handleChongtong(winnerIndex, month) {
    setTimeout(() => {
        let playerName = winnerIndex === 0 ? '사용자(나)' : (winnerIndex === 1 ? '컴퓨터 1' : '컴퓨터 2');
        let msg = `총통! (${month}월 4장)\n${playerName}님이 처음 받은 패에 같은 달 4장이 있어 즉시 승리합니다! (5점 점수 인정)`;

        // For Chongtong, we use a fixed 5 points
        let fakeScores = players.map((_, idx) => ({ total: idx === winnerIndex ? 5 : 0 }));
        let wagerResultMsg = processGameEndWager(winnerIndex, 5, fakeScores);

        showResultModal({
            title: `총통 승리! (${month}월)`,
            winner: playerName,
            finalScore: 5,
            bakText: "총통 (즉시 승리)",
            pureTotal: 5,
            gwang: 0, gwangCount: 0, yul: 0, yulCount: 0, tti: 0, ttiCount: 0, pi: 0, piCount: 0,
            godori: 0, hongdan: false, chodan: false, cheongdan: false,
            goBonus: 0,
            multiplier: 1,
            wagerMsg: wagerResultMsg,
            isDraw: false
        });

        scoreEls[winnerIndex].innerText = 5;
        lastWinnerIndex = winnerIndex;
        btnDeal.style.display = 'block';
        btnDeal.innerText = '판 돌리기';
        currentTurnIndex = null;
    }, 500);
}


// Special render specifically for the deal phase so we don't trigger turn logic
function renderBoardDealingPhase() {
    players.forEach((p, index) => {
        const handEl = handEls[index];
        handEl.innerHTML = '';
        p.hand.forEach((card, cardIdx) => {
            const isHuman = (index === 0);
            const cardEl = createCardElement(card, !isHuman, null); // Hidden for computers
            cardEl.style.zIndex = cardIdx;
            handEl.appendChild(cardEl);
        });
    });

    floorAreaEl.innerHTML = '';
    floorCards.forEach(card => {
        const cardEl = createCardElement(card);
        floorAreaEl.appendChild(cardEl);
    });

    updateDeckCount();
}

// Core Play Mechanics (Player)
function handlePlayerPlayCard(playedCard) {
    if (currentTurnIndex !== 0 || isDealing || window.waitingForGiri) return;

    const p = players[0];
    // Check Bomb condition: 3 in hand, 1 on floor
    const matchingHandCards = p.hand.filter(c => c.month === playedCard.month);
    const matchingFloorCards = floorCards.filter(c => c.month === playedCard.month);

    isDealing = true; // Prevent player from playing another card during animation

    if (matchingHandCards.length === 3 && matchingFloorCards.length === 1) {
        // Restriction: Cannot bomb if the month was already shaken
        if (!p.shakenMonths.includes(playedCard.month)) {
            processBombPhase(matchingHandCards, matchingFloorCards[0], 0);
            return;
        }
    }

    const clickedEl = Array.from(handEls[0].children).find(el => el.dataset.id == playedCard.id);

    animateCardThrow(clickedEl, playedCard, 0, () => {
        if (window.playCardSound) window.playCardSound();
        p.hand = p.hand.filter(c => c.id !== playedCard.id);
        isDealing = false;
        processPlayPhase(playedCard, 0);
    });
}

function animateHandToCollection(cardObj, ownerIndex, callback) {
    const handEl = handEls[ownerIndex];
    const cardEl = Array.from(handEl.children).find(el => el.dataset.id == cardObj.id);
    if (!cardEl) {
        if (callback) callback();
        return;
    }

    const targetArea = playerAreas[ownerIndex].querySelector('.pi-group');
    const targetRect = targetArea.getBoundingClientRect();
    const startRect = cardEl.getBoundingClientRect();

    const flyingCard = cardEl.cloneNode(true);
    flyingCard.style.position = 'fixed';
    flyingCard.style.left = `${startRect.left}px`;
    flyingCard.style.top = `${startRect.top}px`;
    flyingCard.style.zIndex = '9999';
    flyingCard.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
    flyingCard.style.margin = '0';
    document.body.appendChild(flyingCard);

    cardEl.style.visibility = 'hidden';

    requestAnimationFrame(() => {
        flyingCard.style.left = `${targetRect.left + 20}px`;
        flyingCard.style.top = `${targetRect.top - 10}px`;
        flyingCard.style.transform = 'scale(0.5)';
        flyingCard.style.opacity = '0.3';
    });

    let finished = false;
    const cleanup = () => {
        if (finished) return;
        finished = true;
        flyingCard.remove();
        if (callback) callback();
    };
    flyingCard.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, 1200);
}

function animateDeckToHand(cardObj, ownerIndex, callback) {
    const deckEl = document.getElementById('deck');
    if (!deckEl) { callback(); return; }
    const deckRect = deckEl.getBoundingClientRect();

    const targetEl = handEls[ownerIndex];
    const targetRect = targetEl.getBoundingClientRect();

    const flyingCard = document.createElement('img');
    flyingCard.src = (ownerIndex === 0) ? cardObj.imgSrc : 'real_cards/back.jpg';
    flyingCard.className = 'card-img';
    flyingCard.style.position = 'fixed';
    flyingCard.style.left = `${deckRect.left}px`;
    flyingCard.style.top = `${deckRect.top}px`;
    flyingCard.style.zIndex = '9999';
    flyingCard.style.transition = 'all 1.2s ease-in-out';
    flyingCard.style.margin = '0';
    document.body.appendChild(flyingCard);

    requestAnimationFrame(() => {
        let xOffset = 0;
        if (targetEl.children && targetEl.children.length > 0) {
            const lastChildRect = targetEl.lastElementChild.getBoundingClientRect();
            xOffset = (lastChildRect.left - targetRect.left) + 40;
        }
        flyingCard.style.left = `${targetRect.left + xOffset}px`;
        flyingCard.style.top = `${targetRect.top}px`;
    });

    let finished = false;
    const cleanup = () => {
        if (finished) return;
        finished = true;
        flyingCard.remove();
        if (callback) callback();
    };
    flyingCard.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, 1600);
}

function animateDeckToCollection(cardObj, ownerIndex, callback) {
    const deckEl = document.getElementById('deck');
    if (!deckEl) { callback(); return; }
    const deckRect = deckEl.getBoundingClientRect();

    const targetArea = playerAreas[ownerIndex].querySelector('.pi-group');
    const targetRect = targetArea.getBoundingClientRect();

    const flyingCard = document.createElement('img');
    flyingCard.src = cardObj.imgSrc;
    flyingCard.className = 'card-img';
    flyingCard.style.position = 'fixed';
    flyingCard.style.left = `${deckRect.left}px`;
    flyingCard.style.top = `${deckRect.top}px`;
    flyingCard.style.zIndex = '9999';
    flyingCard.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
    flyingCard.style.margin = '0';
    document.body.appendChild(flyingCard);

    requestAnimationFrame(() => {
        flyingCard.style.left = `${targetRect.left + 20}px`;
        flyingCard.style.top = `${targetRect.top - 10}px`;
        flyingCard.style.transform = 'scale(0.5)';
        flyingCard.style.opacity = '0.3';
    });

    let finished = false;
    const cleanup = () => {
        if (finished) return;
        finished = true;
        flyingCard.remove();
        if (callback) callback();
    };
    flyingCard.addEventListener('transitionend', cleanup, { once: true });
    setTimeout(cleanup, 1200);
}

async function handlePlayBonusCard(card, ownerIndex) {
    if (currentTurnIndex !== ownerIndex || isDealing || window.waitingForGiri) return;

    isDealing = true;

    // 1. Animate from hand to collection
    await new Promise(resolve => {
        animateHandToCollection(card, ownerIndex, () => {
            // Remove from hand model
            players[ownerIndex].hand = players[ownerIndex].hand.filter(c => c.id !== card.id);
            // Move to collection model
            players[ownerIndex].collected.pi.push(card);
            if (window.playCardSound) window.playCardSound();
            renderBoard();
            resolve();
        });
    });

    // 2. Loop to draw replacement from deck to hand
    while (deck.length > 0) {
        let replacement = deck.shift();
        if (replacement.type === 'bonus') {
            await new Promise(resolve => {
                animateDeckToCollection(replacement, ownerIndex, () => {
                    players[ownerIndex].collected.pi.push(replacement);
                    if (window.playCardSound) window.playCardSound();
                    renderBoard();
                    resolve();
                });
            });
        } else {
            // Animate moving to hand slowly
            await new Promise(resolve => {
                animateDeckToHand(replacement, ownerIndex, () => {
                    players[ownerIndex].hand.push(replacement);
                    players[ownerIndex].hand.sort((a, b) => a.month - b.month);
                    if (window.playCardSound) window.playCardSound();
                    renderBoard();
                    resolve();
                });
            });
            break; // Finished getting a normal card for hand
        }
    }

    isDealing = false;
    renderBoard();

    // TURN CONTINUES
    if (ownerIndex !== 0) {
        setTimeout(playComAiCard, 600);
    } else {
        renderBoard(); // Forces recreation of elements with correct bindings
    }
}

// Process a card played from hand
function processPlayPhase(playedCard, turnOwnerIndex) {
    // 1. Check match with floor
    let matchedFloorCards = floorCards.filter(c => c.month === playedCard.month);

    // Save context for Ssanda (Ppeok), Ttaddak, etc.
    window.turnContext.playedCard = playedCard;
    window.turnContext.matchedFloorCards = [...matchedFloorCards];
    window.turnContext.potentialHandCapture = [];

    if (matchedFloorCards.length === 0) {
        // No match -> goes to floor immediately (as potential for Jjok)
        floorCards.push(playedCard);
        renderBoard();
        promptGiriFlip(turnOwnerIndex);
    } else if (matchedFloorCards.length === 1) {
        // 1 match -> potentially capture (but wait for Giri to check for Ppeok)
        window.turnContext.potentialHandCapture = [playedCard, matchedFloorCards[0]];
        // Temporarily remove matched floor card to avoid Giri matching the same individual card
        floorCards = floorCards.filter(c => c.id !== matchedFloorCards[0].id);
        renderBoard();
        promptGiriFlip(turnOwnerIndex);
    } else if (matchedFloorCards.length === 3) {
        // 3 matches (Taking existing Ppeok or group) -> Take all immediately
        window.turnContext.potentialHandCapture = [playedCard, ...matchedFloorCards];
        floorCards = floorCards.filter(c => c.month !== playedCard.month);
        renderBoard();
        promptGiriFlip(turnOwnerIndex);
    } else if (matchedFloorCards.length === 2) {
        // 2 matches -> User / Com must select which one to take
        if (turnOwnerIndex === 0) {
            showCardSelection(matchedFloorCards, (selectedCard) => {
                window.turnContext.potentialHandCapture = [playedCard, selectedCard];
                floorCards = floorCards.filter(c => c.id !== selectedCard.id);
                renderBoard();
                promptGiriFlip(turnOwnerIndex);
            });
        } else {
            // Com randomly picks one
            let pick = matchedFloorCards[Math.floor(Math.random() * matchedFloorCards.length)];
            window.turnContext.potentialHandCapture = [playedCard, pick];
            floorCards = floorCards.filter(c => c.id !== pick.id);
            renderBoard();
            promptGiriFlip(turnOwnerIndex);
        }
    }
}

function promptGiriFlip(turnOwnerIndex) {
    if (turnOwnerIndex === 0) {
        window.waitingForGiri = true;
        document.getElementById('deck').classList.add('clickable-deck');
    } else {
        setTimeout(() => {
            animateGiriCard(turnOwnerIndex);
        }, 800);
    }
}

function animateGiriCard(turnOwnerIndex) {
    if (deck.length === 0) {
        processGiriPhase(turnOwnerIndex);
        return;
    }
    const giriCard = deck[0];
    const deckRect = document.getElementById('deck').getBoundingClientRect();
    const floorRect = floorAreaEl.getBoundingClientRect();

    const targetX = floorRect.left + floorRect.width / 2 - 30; // approx card half width
    const targetY = floorRect.top + floorRect.height / 2 - 47;

    const flyingCard = document.createElement('img');
    flyingCard.src = giriCard.imgSrc;
    flyingCard.className = 'card-img';
    flyingCard.style.position = 'fixed';
    flyingCard.style.left = `${deckRect.left}px`;
    flyingCard.style.top = `${deckRect.top}px`;
    flyingCard.style.zIndex = '9999';
    flyingCard.style.transition = 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)';
    flyingCard.style.margin = '0';
    flyingCard.style.transform = 'scale(1)';
    flyingCard.style.pointerEvents = 'none';

    document.body.appendChild(flyingCard);

    flyingCard.getBoundingClientRect();

    const randomRotation = (Math.random() - 0.5) * 40;

    flyingCard.style.left = `${targetX}px`;
    flyingCard.style.top = `${targetY}px`;
    flyingCard.style.transform = `scale(1.1) rotate(${randomRotation}deg)`;

    let transitionFinished = false;
    const cleanup = () => {
        if (transitionFinished) return;
        transitionFinished = true;
        flyingCard.remove();
        if (window.playCardSound) window.playCardSound();
        processGiriPhase(turnOwnerIndex);
    };

    flyingCard.addEventListener('transitionend', cleanup, { once: true });
    // Safety timeout: transition is 0.6s
    setTimeout(cleanup, 1000);
}

function processGiriPhase(turnOwnerIndex) {
    let giriCard = null;
    let matchedFloorCards = [];

    if (deck.length > 0) {
        giriCard = deck.shift();
        matchedFloorCards = floorCards.filter(c => c.month === giriCard.month);
    }

    let capturedThisTurn = [...(window.turnContext?.potentialHandCapture || [])];

    const isLastTurn = players.every(p => p.hand.length === 0) && (deck.length === 0 && !giriCard);

    // --- Ssanda (Ppeok) Logic ---
    let handCard = window.turnContext ? window.turnContext.playedCard : null;
    let handMatchedCount = (window.turnContext && window.turnContext.matchedFloorCards) ? window.turnContext.matchedFloorCards.length : 0;
    let isPpeok = false;

    if (!isLastTurn && handCard && giriCard && handCard.month === giriCard.month && handMatchedCount === 1) {
        isPpeok = true;
    }

    const finishGiriPhase = () => {
        if (isPpeok) {
            // It's a Ppeok! Everything stays/goes on the floor.
            floorCards.push(handCard, window.turnContext.matchedFloorCards[0], giriCard);
            capturedThisTurn = []; // Nothing captured
            window.turnContext.potentialHandCapture = []; // Clear visual pending
            showEventAlert('헉~ 뻑!', turnOwnerIndex === 0 ? 'player' : 'com');
        }

        floorCards.sort((a, b) => a.month - b.month);

        if (capturedThisTurn.length > 0) {
            animateCardCapture(capturedThisTurn, turnOwnerIndex, onGiriFinishCapture);
        } else {
            onGiriFinishCapture();
        }

        function onGiriFinishCapture() {
            window.turnContext.potentialHandCapture = []; // CRITICAL: Clear visuals after move
            let stolenCount = 0;

            if (!isPpeok) {
                // Detect Jjok (쪽)
                if (handMatchedCount === 0 && handCard && giriCard && handCard.month === giriCard.month) {
                    showEventAlert('쪽!', turnOwnerIndex === 0 ? 'player' : 'com');
                    if (!isLastTurn) stolenCount++;
                }

                // Detect Ttaddak (따닥)
                if (handMatchedCount === 1 && handCard && giriCard && handCard.month === giriCard.month) {
                    showEventAlert('따닥!', turnOwnerIndex === 0 ? 'player' : 'com');
                    if (!isLastTurn) stolenCount++;
                }

                // Detect "Taking Ppeok" (뻑 먹기)
                let monthsCaptured = {};
                capturedThisTurn.forEach(c => {
                    monthsCaptured[c.month] = (monthsCaptured[c.month] || 0) + 1;
                });
                for (let m in monthsCaptured) {
                    if (monthsCaptured[m] === 4) {
                        showEventAlert('뻑 먹기!', turnOwnerIndex === 0 ? 'player' : 'com');
                        if (!isLastTurn) stolenCount++;
                    }
                }
            }

            // Detect Sseul (쓸 / 판쓰리)
            if (floorCards.length === 0 && capturedThisTurn.length > 0 && !isLastTurn) {
                showEventAlert('판쓸!', turnOwnerIndex === 0 ? 'player' : 'com');
                stolenCount++;
            }

            let postStealAction = async () => {
                renderBoard();
                await new Promise(resolve => setTimeout(resolve, 150));

                await evaluateAnimalRules(turnOwnerIndex);
                let currentScoreObj = calculateScore(players[turnOwnerIndex].collected, turnOwnerIndex);
                let maxScore = players[turnOwnerIndex].maxScore;

                if (currentScoreObj.total >= 3 && currentScoreObj.total > maxScore) {
                    if (isLastTurn) {
                        setTimeout(endGame, 500);
                        return;
                    }
                    promptGoStop(turnOwnerIndex, currentScoreObj.total);
                    return;
                }
                proceedToNextTurn(turnOwnerIndex);
            };

            if (stolenCount > 0) {
                animateStealPi(turnOwnerIndex, stolenCount, postStealAction);
            } else {
                postStealAction();
            }
        }
    };

    if (isPpeok) {
        finishGiriPhase();
    } else {
        // Normal Giri Logic
        if (!giriCard) {
            // No giri card, just finish with whatever the hand card captured
            finishGiriPhase();
        } else if (giriCard.type === 'bonus') {
            resolveCaptures([giriCard], turnOwnerIndex); // Resolve immediately so it's not lost
            if (window.playCardSound) window.playCardSound();

            renderBoard();
            setTimeout(() => {
                animateGiriCard(turnOwnerIndex);
            }, 600);
            return;
        } else if (matchedFloorCards.length === 0) {
            floorCards.push(giriCard);
            finishGiriPhase();
        } else if (matchedFloorCards.length === 1) {
            capturedThisTurn.push(giriCard, matchedFloorCards[0]);
            floorCards = floorCards.filter(c => c.id !== matchedFloorCards[0].id);
            finishGiriPhase();
        } else if (matchedFloorCards.length === 3) {
            capturedThisTurn.push(giriCard, ...matchedFloorCards);
            floorCards = floorCards.filter(c => c.month !== giriCard.month);
            finishGiriPhase();
        } else if (matchedFloorCards.length === 2) {
            if (turnOwnerIndex === 0) {
                showCardSelection(matchedFloorCards, (selectedCard) => {
                    capturedThisTurn.push(giriCard, selectedCard);
                    floorCards = floorCards.filter(c => c.id !== selectedCard.id);
                    finishGiriPhase();
                });
            } else {
                let pick = matchedFloorCards[Math.floor(Math.random() * matchedFloorCards.length)];
                capturedThisTurn.push(giriCard, pick);
                floorCards = floorCards.filter(c => c.id !== pick.id);
                finishGiriPhase();
            }
        }
    }
}
function processAnimalMoney(takerIndex, payments) {
    // payments: [{ payerIndex, amount }]
    payments.forEach(pInfo => {
        const payer = players[pInfo.payerIndex];
        let actualPay = pInfo.amount;
        if (payer.money < actualPay) actualPay = payer.money;

        payer.money -= actualPay;
        players[takerIndex].money += actualPay;
    });

    moneyEls.forEach((el, idx) => el.innerText = players[idx].money.toLocaleString());
    playerMoney = players[0].money;
    com1Money = players[1].money;
    com2Money = players[2].money;
}

function showEventAlertWithConfirm(message, ownerIndex) {
    return new Promise(resolve => {
        let overlay = document.createElement('div');
        // ... (UI setup same as before)
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        overlay.style.zIndex = '99998';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';

        let div = document.createElement('div');
        div.style.backgroundColor = ownerIndex === 0 ? 'rgba(0, 0, 255, 0.9)' : 'rgba(255, 0, 0, 0.9)';
        div.style.color = 'white';
        div.style.padding = '15px 25px';
        div.style.fontSize = '1.2rem';
        div.style.fontWeight = 'bold';
        div.style.borderRadius = '8px';
        div.style.boxShadow = '0 5px 15px rgba(0,0,0,0.5)';
        div.style.textAlign = 'center';
        div.style.zIndex = '99999';

        let textObj = document.createElement('div');
        textObj.innerText = message;
        textObj.style.marginBottom = '15px';
        div.appendChild(textObj);

        let btn = document.createElement('button');
        btn.innerText = '확인';
        btn.style.fontSize = '1rem';
        btn.style.padding = '8px 16px';
        btn.style.cursor = 'pointer';
        btn.style.borderRadius = '5px';
        btn.style.border = 'none';
        btn.style.backgroundColor = 'white';
        btn.style.color = 'black';
        btn.style.fontWeight = 'bold';

        btn.onclick = () => {
            overlay.remove();
            resolve();
        };

        div.appendChild(btn);
        overlay.appendChild(div);
        document.body.appendChild(overlay);

        btn.focus();
    });
}

function countCurrentAnimals(playerIndex) {
    const collection = players[playerIndex].collected;
    let count = 0;
    ['gwang', 'yul', 'tti', 'pi'].forEach(type => {
        collection[type].forEach(card => {
            const fileName = card.imgSrc.split('/').pop();
            if (animalCardCounts[fileName]) {
                count += animalCardCounts[fileName];
            }
        });
    });
    return count;
}

async function evaluateAnimalRules(turnOwnerIndex) {
    const currentAnimals = countCurrentAnimals(turnOwnerIndex);
    let prevAnimals = players[turnOwnerIndex].animals;

    if (currentAnimals > Math.max(4, prevAnimals)) {
        const myMultiplier = players[turnOwnerIndex].multiplier;
        const incrementalBase = (currentAnimals - Math.max(4, prevAnimals)) * 1000;

        let payments = [];
        let breakdownMsgs = [];
        let turnTotalGain = 0;

        const formatMoneyValue = (amount) => {
            if (amount >= 10000) {
                let man = Math.floor(amount / 10000);
                let chun = amount % 10000;
                let str = (man > 0 ? man : "") + "만";
                if (chun > 0) str += (chun / 1000) + "천";
                return str + "원";
            } else {
                return amount.toLocaleString() + "원";
            }
        };

        players.forEach((p, idx) => {
            if (idx === turnOwnerIndex) return;

            const oppAnimals = countCurrentAnimals(idx);
            const isDongmulBak = (oppAnimals === 0);
            const amountForThisOpp = (isDongmulBak ? incrementalBase * 2 : incrementalBase) * myMultiplier;

            payments.push({ payerIndex: idx, amount: amountForThisOpp });
            turnTotalGain += amountForThisOpp;

            let name = (idx === 0) ? "나" : (idx === 1 ? "컴퓨터1" : "컴퓨터2");
            let bakLabel = isDongmulBak ? " (동물박)" : "";
            breakdownMsgs.push(`${name}: ${formatMoneyValue(amountForThisOpp)}${bakLabel}`);
        });

        if (turnTotalGain > 0) {
            processAnimalMoney(turnOwnerIndex, payments);
            players[turnOwnerIndex].animalBonusPaid += turnTotalGain;

            const totalPaidSoFar = players[turnOwnerIndex].animalBonusPaid;
            const msg = `앗싸! 이번 수익: ${formatMoneyValue(turnTotalGain)}\n` +
                `${breakdownMsgs.join("\n")}\n` +
                `(현재 동물이 ${currentAnimals}마리, 총 수익: ${formatMoneyValue(totalPaidSoFar)})`;

            await showEventAlertWithConfirm(msg, turnOwnerIndex);
        }
    }
    players[turnOwnerIndex].animals = currentAnimals;
}

function proceedToNextTurn(turnOwnerIndex) {
    const isGameOver = players.every(p => p.hand.length === 0 && p.emptyTurns === 0);

    if (isGameOver) {
        setTimeout(endGame, 500);
        return;
    }

    setTimeout(() => {
        currentTurnIndex = (turnOwnerIndex + 1) % 3;
        renderBoard();
        if (currentTurnIndex !== 0) {
            setTimeout(playComTurn, 600);
        }
    }, 600);
}

function resolveCaptures(cards, ownerIndex) {
    let targetCollection = players[ownerIndex].collected;

    cards.forEach(card => {
        if (card.type === 'gwang') {
            targetCollection.gwang.push(card);
        } else if (card.type === 'yul') {
            targetCollection.yul.push(card);
        } else if (card.type === 'tti') {
            targetCollection.tti.push(card);
        } else {
            targetCollection.pi.push(card);
        }
    });
}

// Animation for drawing captured cards into collected score area
function animateCardCapture(capturedCards, turnOwnerIndex, callback) {
    if (!capturedCards || capturedCards.length === 0) {
        callback();
        return;
    }

    renderBoard();
    const targetArea = playerAreas[turnOwnerIndex].querySelector('.collected-cards');
    const targetRect = targetArea.getBoundingClientRect();
    const floorRect = floorAreaEl.getBoundingClientRect();

    let animationsRunning = capturedCards.length;

    capturedCards.forEach((cardObj, idx) => {
        const flyingCard = document.createElement('img');
        flyingCard.src = cardObj.imgSrc;
        flyingCard.className = 'card-img';
        flyingCard.style.position = 'fixed';

        // Start roughly where the floor is
        flyingCard.style.left = `${floorRect.left + floorRect.width / 2 - 30 + (Math.random() * 60 - 30)}px`;
        flyingCard.style.top = `${floorRect.top + floorRect.height / 2 - 47 + (Math.random() * 40 - 20)}px`;
        flyingCard.style.zIndex = '9999';

        // Slightly stagger delays
        let delay = idx * 0.1;
        flyingCard.style.transition = `all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) ${delay}s`;
        flyingCard.style.margin = '0';
        flyingCard.style.transform = `scale(1.2) rotate(${(Math.random() - 0.5) * 60}deg)`;
        flyingCard.style.pointerEvents = 'none';

        document.body.appendChild(flyingCard);

        flyingCard.getBoundingClientRect(); // reflow

        // Move to target corner
        flyingCard.style.left = `${targetRect.left + 50}px`;
        flyingCard.style.top = `${targetRect.top + 30}px`;
        flyingCard.style.transform = 'scale(0.5) rotate(0deg)';
        flyingCard.style.opacity = '0.3';

        let transitionFinished = false;
        const cleanup = () => {
            if (transitionFinished) return;
            transitionFinished = true;
            flyingCard.remove();

            // Only play the sound once for the very first card landing
            if (idx === 0 && window.playCardSound) {
                window.playCardSound();
            }

            animationsRunning--;
            if (animationsRunning <= 0) {
                // Done animating. Officially resolve to data models.
                resolveCaptures(capturedCards, turnOwnerIndex);
                renderBoard(); // Final update to update text counters and dom
                callback();
            }
        };

        flyingCard.addEventListener('transitionend', cleanup, { once: true });
        // Safety timeout: transition is 0.5s + staggered delay
        setTimeout(cleanup, 1000 + (capturedCards.length * 100));
    });
}

function animateStealPi(takerIndex, count, callback) {
    // In 3-player, steal from all opponents (if they have Pi)
    let stoleSomething = false;

    players.forEach((p, idx) => {
        if (idx !== takerIndex) {
            let victimCollection = p.collected;

            // Sort to prioritize normal Pi over double Pi
            // We want to pop() from the end, so put normal Pi at the end.
            victimCollection.pi.sort((a, b) => {
                const aVal = (a.type === 'kasu' || a.type === 'bonus' || (a.month === 9 && a.type === 'yul')) ? 2 : 1;
                const bVal = (b.type === 'kasu' || b.type === 'bonus' || (b.month === 9 && b.type === 'yul')) ? 2 : 1;
                return bVal - aVal; // Double Pi (2) first, Normal Pi (1) last. pop() will take Normal Pi first.
            });

            let stolenFromThisVictim = [];
            for (let i = 0; i < count; i++) {
                if (victimCollection.pi.length > 0) {
                    stolenFromThisVictim.push(victimCollection.pi.pop());
                }
            }

            if (stolenFromThisVictim.length > 0) {
                stoleSomething = true;
                // Animate for each stolen card
                renderBoard();

                const sourceArea = playerAreas[idx].querySelector('.pi-group');
                const targetArea = playerAreas[takerIndex].querySelector('.pi-group');
                const sourceRect = sourceArea.getBoundingClientRect();
                const targetRect = targetArea.getBoundingClientRect();

                let victimAnimations = stolenFromThisVictim.length;

                stolenFromThisVictim.forEach((cardObj, sIdx) => {
                    const flyingCard = document.createElement('img');
                    flyingCard.src = cardObj.imgSrc;
                    flyingCard.className = 'card-img';
                    flyingCard.style.position = 'fixed';
                    flyingCard.style.left = `${sourceRect.left + 20}px`;
                    flyingCard.style.top = `${sourceRect.top - 10}px`;
                    flyingCard.style.zIndex = '9999';
                    flyingCard.style.transition = 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
                    flyingCard.style.transform = 'scale(0.8)';

                    document.body.appendChild(flyingCard);

                    requestAnimationFrame(() => {
                        flyingCard.style.left = `${targetRect.left + 20}px`;
                        flyingCard.style.top = `${targetRect.top - 10}px`;
                        flyingCard.style.transform = 'scale(0.5)';
                        flyingCard.style.opacity = '0.3';
                    });

                    flyingCard.addEventListener('transitionend', () => {
                        flyingCard.remove();
                        players[takerIndex].collected.pi.push(cardObj);
                        victimAnimations--;
                        if (victimAnimations === 0) {
                            renderBoard();
                        }
                    }, { once: true });
                });
            }
        }
    });

    if (!stoleSomething) {
        if (callback) callback();
    } else {
        // Wait for animations to broadly finish before callback
        setTimeout(callback, 1000);
    }
}

function showEventAlert(message, ownerType) {
    // Simple temporary overlay for events
    let div = document.createElement('div');
    div.innerText = message;
    div.style.position = 'fixed';
    div.style.top = '50%';
    div.style.left = '50%';
    div.style.transform = 'translate(-50%, -50%)';
    div.style.backgroundColor = ownerType === 'player' ? 'rgba(0, 0, 255, 0.8)' : 'rgba(255, 0, 0, 0.8)';
    div.style.color = 'white';
    div.style.padding = '20px 40px';
    div.style.fontSize = '3rem';
    div.style.fontWeight = 'bold';
    div.style.borderRadius = '15px';
    div.style.zIndex = '99999';
    div.style.pointerEvents = 'none';
    div.style.animation = 'fadeOutUp 1.5s ease-out forwards';

    document.body.appendChild(div);

    setTimeout(() => {
        div.remove();
    }, 1500);
}

function handleEmptyTurn(turnOwnerIndex) {
    console.log(`[Empty Turn] Player ${turnOwnerIndex} executes empty turn.`);
    players[turnOwnerIndex].emptyTurns--;

    // 빈 턴일 경우 패를 내지 않고 대기 상태로 진입 (기리패 수동 클릭)
    window.turnContext.playedCardMatchedLength = -1; // 따닥 방지
    window.turnContext.playedCard = null;

    promptGiriFlip(turnOwnerIndex);
}

function processBombPhase(handCards, floorCard, turnOwnerIndex) {
    console.log(`[Bomb] Player ${turnOwnerIndex} used Bomb!`);
    showBombCards(turnOwnerIndex, handCards);
    showEventAlert('폭탄!', turnOwnerIndex === 0 ? 'player' : 'com');

    const p = players[turnOwnerIndex];
    p.multiplier *= 2;
    p.shook = true;
    p.emptyTurns += 2;
    p.hand = p.hand.filter(c => !handCards.includes(c));

    let badge = bombBadgeEls[turnOwnerIndex];
    if (badge) badge.style.display = 'inline-block';

    // Find representative element for animation
    const container = handEls[turnOwnerIndex];
    const repCard = handCards[0];
    const sourceEl = Array.from(container.children).find(el => el.dataset.id == repCard.id) || container.lastElementChild;
    const capturedThisTurn = [...handCards, floorCard];

    floorCards = floorCards.filter(c => c.id !== floorCard.id);

    // Context clean and initialization
    window.turnContext.playedCardMatchedLength = -1; // 따닥 방지
    window.turnContext.playedCard = handCards[0]; // Representative
    window.turnContext.matchedFloorCards = [floorCard];
    window.turnContext.potentialHandCapture = [];

    animateStealPi(turnOwnerIndex, 1, () => {
        animateCardThrow(sourceEl, repCard, turnOwnerIndex, () => {
            if (window.playCardSound) window.playCardSound();
            if (turnOwnerIndex === 0) isDealing = false; // Reset dealing state so player can click deck
            resolveCaptures(capturedThisTurn, turnOwnerIndex);
            renderBoard();
            promptGiriFlip(turnOwnerIndex);
        });
    });
}

function playComTurn() {
    const p = players[currentTurnIndex];
    if (p.hand.length === 0 || currentTurnIndex === 0) return;

    if (isDealing) {
        setTimeout(playComTurn, 500);
        return;
    }

    if (p.emptyTurns > 0) {
        // AI Choice: Skip or Play?
        let hasMatch = false;
        for (let c of p.hand) {
            if (floorCards.some(f => f.month === c.month)) {
                hasMatch = true;
                break;
            }
        }

        if (!hasMatch || Math.random() < 0.5) {
            handleEmptyTurn(currentTurnIndex);
            return;
        }
    }

    // AI Shake Logic
    if (!p.shook) {
        let monthToShake = -1;
        for (let i = 1; i <= 12; i++) {
            if (p.hand.filter(c => c.month === i).length === 3) {
                // Shake condition: must have 3 in hand AND 0 on floor for that month
                const floorMatch = floorCards.some(fc => fc.month === i);
                if (!floorMatch) {
                    monthToShake = i;
                    break;
                }
            }
        }

        // Randomly decide to shake if reachable (70% chance)
        if (monthToShake !== -1 && Math.random() < 0.7) {
            executeShake(currentTurnIndex, monthToShake);
            // Give brief delay before playing card so shake is visible
            setTimeout(playComAiCard, 2000);
            return;
        }
    }

    playComAiCard();
}

function playComAiCard() {
    const p = players[currentTurnIndex];
    // Dumb AI: Try to find a card that matches the floor
    // Check for bonus cards first
    let bonusCard = p.hand.find(c => c.type === 'bonus');
    if (bonusCard) {
        handlePlayBonusCard(bonusCard, currentTurnIndex);
        return;
    }

    let cardToPlay = null;
    let isBomb = false;
    let matchingHandCards = [];
    let matchingFloorCard = null;

    // Check for bomb first
    for (let c of p.hand) {
        matchingHandCards = p.hand.filter(handCard => handCard.month === c.month);
        let floorMatch = floorCards.filter(floorCard => floorCard.month === c.month);

        if (matchingHandCards.length === 3 && floorMatch.length === 1) {
            // Restriction: Cannot bomb if the month was already shaken
            if (!p.shakenMonths.includes(c.month)) {
                isBomb = true;
                matchingFloorCard = floorMatch[0];
                break;
            }
        }
    }

    if (isBomb) {
        // Initialize context for Com bomb
        window.turnContext.playedCard = matchingHandCards[0];
        window.turnContext.matchedFloorCards = [matchingFloorCard];
        window.turnContext.potentialHandCapture = [];
        processBombPhase(matchingHandCards, matchingFloorCard, currentTurnIndex);
        return;
    }

    for (let c of p.hand) {
        if (floorCards.some(f => f.month === c.month)) {
            cardToPlay = c;
            break;
        }
    }

    // If no match, just play the first card
    if (!cardToPlay) {
        cardToPlay = p.hand[0];
    }

    const cardEl = Array.from(handEls[currentTurnIndex].children).find(el => el.dataset.id == cardToPlay.id) || handEls[currentTurnIndex].lastElementChild;

    animateCardThrow(cardEl, cardToPlay, currentTurnIndex, () => {
        if (window.playCardSound) window.playCardSound();
        p.hand = p.hand.filter(c => c.id !== cardToPlay.id);
        processPlayPhase(cardToPlay, currentTurnIndex);
    });
}

function endGame(explicitWinnerIndex = null) {
    currentTurnIndex = null;
    let scores = players.map((p, idx) => calculateScore(p.collected, idx));

    setTimeout(() => {
        let winnerIndex = -1;

        if (explicitWinnerIndex !== null) {
            winnerIndex = explicitWinnerIndex;
        } else {
            // Natural termination (deck empty)
            let maxScore = -1;
            scores.forEach((s, idx) => {
                if (s.total >= 3 && s.total > maxScore) {
                    maxScore = s.total;
                    winnerIndex = idx;
                }
            });
        }

        if (winnerIndex !== -1) {
            let winnerScoreInfo = scores[winnerIndex];
            let pureTotal = winnerScoreInfo.gwang + winnerScoreInfo.yul + winnerScoreInfo.tti + winnerScoreInfo.pi;
            let finalScore = pureTotal;
            let bakMsgs = [];
            let totalMultiplier = 1;

            let winnerGoCount = players[winnerIndex].goCount;

            // 1. Go Point Bonus
            let goBonusPoints = 0;
            if (winnerGoCount === 1) goBonusPoints = 1;
            else if (winnerGoCount === 2) goBonusPoints = 2;
            finalScore += goBonusPoints;

            // 2. Multipliers
            if (players[winnerIndex].multiplier > 1) {
                totalMultiplier *= players[winnerIndex].multiplier;
                bakMsgs.push(`${players[winnerIndex].shook ? "흔들기/폭탄" : "배수"}(x${players[winnerIndex].multiplier})`);
            }

            // High Go Multiplier (3+ Go)
            if (winnerGoCount >= 3) {
                let goMult = Math.pow(2, winnerGoCount - 2);
                totalMultiplier *= goMult;
                bakMsgs.push(`${winnerGoCount}고(x${goMult})`);
            } else if (winnerGoCount > 0) {
                bakMsgs.push(`${winnerGoCount}고`);
            }

            // Opponent specific baks
            players.forEach((p, idx) => {
                if (idx === winnerIndex) return;
                let pScore = scores[idx];
                let pBakMsgs = [];
                let pMultiplier = 1;

                // 광박
                if (winnerScoreInfo.gwang > 0 && pScore.gwangCount === 0) {
                    pMultiplier *= 2;
                    pBakMsgs.push("광박");
                }
                // 피박 (In 3-player, usually <= 5 cards)
                if (winnerScoreInfo.pi > 0 && pScore.piCount > 0 && pScore.piCount <= 5) {
                    pMultiplier *= 2;
                    pBakMsgs.push("피박");
                }
                // 고박 (He called Go but someone else won)
                if (p.goCount > 0) {
                    pMultiplier *= 2;
                    pBakMsgs.push("고박");
                }

                // In Go-Stop, the winner's score is multiplied per loser
                // But for simplicity, we'll track if ANYONE was bakked for the general display,
                // and handle actual money per loser in processGameEndWager
                if (pMultiplier > 1) {
                    bakMsgs.push(...pBakMsgs);
                }
            });

            // Clean up duplicate bak messages for display
            bakMsgs = [...new Set(bakMsgs)];

            finalScore *= totalMultiplier;
            winnerScoreInfo.multiplierObj = totalMultiplier;
            winnerScoreInfo.goBonusObj = goBonusPoints;

            let bakText = bakMsgs.length > 0 ? ` [${bakMsgs.join(", ")}] 적용` : "";

            scoreEls[winnerIndex].innerText = finalScore;
            lastWinnerIndex = winnerIndex;

            let wagerResultMsg = processGameEndWager(winnerIndex, finalScore, scores);

            showResultModal({
                winner: winnerIndex === 0 ? '사용자(나)' : (winnerIndex === 1 ? '컴퓨터 1' : '컴퓨터 2'),
                finalScore: finalScore,
                bakText: bakText,
                pureTotal: pureTotal,
                gwang: winnerScoreInfo.gwang,
                gwangCount: winnerScoreInfo.gwangCount,
                yul: winnerScoreInfo.yul,
                yulCount: winnerScoreInfo.yulCount || 0,
                tti: winnerScoreInfo.tti,
                ttiCount: winnerScoreInfo.ttiCount || 0,
                pi: winnerScoreInfo.pi,
                piCount: winnerScoreInfo.piCount,
                godori: winnerScoreInfo.godori,
                hongdan: winnerScoreInfo.hongdan,
                chodan: winnerScoreInfo.chodan,
                cheongdan: winnerScoreInfo.cheongdan,
                goBonus: goBonusPoints,
                multiplier: winnerScoreInfo.multiplierObj,
                wagerMsg: wagerResultMsg,
                isDraw: false
            });
        } else {
            showResultModal({
                isDraw: true,
                msg: "무승부 (나가리)\n\n[머니 정산] 이동 없음."
            });
        }

        // If someone is bankrupt, btnDeal is already hidden inside processGameEndWager
        if (players.every(p => p.money > 0)) {
            btnDeal.style.display = 'block';
            btnDeal.innerText = '판 돌리기';
        }
    }, 500);
}

// --- Custom Modal Logic ---
function showResultModal(data) {
    const modal = document.getElementById('result-modal');
    const body = document.getElementById('result-modal-body');

    let content = "";
    if (data.isDraw) {
        content = `<div class="result-main">${data.msg}</div>`;
    } else {
        const godoriHtml = data.godori > 0 ? `<div class="result-detail-item"><span class="result-label">고도리</span><span class="result-value">+${data.godori} 점</span></div>` : "";
        const danHtml = (data.hongdan || data.chodan || data.cheongdan) ?
            `<div class="result-detail-item"><span class="result-label">단 종류</span><span class="result-value">${[data.hongdan ? '홍단' : '', data.chodan ? '초단' : '', data.cheongdan ? '청단' : ''].filter(v => v).join(', ')}</span></div>` : "";

        content = `
            <div class="result-main">
                <span class="result-winner">${data.title || data.winner + ' 승리!'}</span>
                <span style="font-size: 1.8rem; color: #fff;">최종 ${data.finalScore} 점</span>
                <div style="color: #00d2ff; font-size: 0.9rem; margin-top: 5px;">${data.bakText}</div>
            </div>
            
            <div class="result-separator"></div>
            
            <h4>상세 점수 내역</h4>
            <div class="result-detail-item"><span class="result-label">광</span><span class="result-value">${data.gwang} 점 (${data.gwangCount}장)</span></div>
            <div class="result-detail-item"><span class="result-label">열</span><span class="result-value">${data.yul} 점 (${data.yulCount}장)</span></div>
            ${godoriHtml}
            <div class="result-detail-item"><span class="result-label">띠</span><span class="result-value">${data.tti} 점 (${data.ttiCount}장)</span></div>
            ${danHtml}
            <div class="result-detail-item"><span class="result-label">피</span><span class="result-value">${data.pi} 점 (${data.piCount}장)</span></div>
            
            <div class="result-total-box" style="margin-top: 15px;">
                <div class="result-detail-item" style="border:none;"><span class="result-label">족보 총합</span><span class="result-value">${data.pureTotal} 점</span></div>
                ${data.goBonus > 0 ? `<div class="result-detail-item" style="border:none;"><span class="result-label">고 보너스</span><span class="result-value">+${data.goBonus} 점</span></div>` : ""}
                ${data.multiplier > 1 ? `<div class="result-detail-item" style="border:none;"><span class="result-label">최종 배수</span><span class="result-value">x${data.multiplier}배</span></div>` : ""}
            </div>
            
            <div style="background: rgba(0, 210, 255, 0.1); padding: 10px; border-radius: 8px; font-size: 0.95rem; text-align: center;">
                ${data.wagerMsg}
            </div>
        `;
    }

    body.innerHTML = content;
    modal.style.display = 'flex';

    // Reset modal position to center
    const contentEl = document.getElementById('result-modal-content');
    contentEl.style.top = '50%';
    contentEl.style.left = '50%';
    contentEl.style.transform = 'translate(-50%, -50%)';
}

function closeResultModal() {
    document.getElementById('result-modal').style.display = 'none';
}

document.getElementById('modal-confirm-btn').addEventListener('click', closeResultModal);
document.getElementById('close-result-modal').addEventListener('click', closeResultModal);

// --- Draggable Logic ---
(function () {
    const header = document.getElementById('result-modal-header');
    const modalContent = document.getElementById('result-modal-content');
    const overlay = document.getElementById('result-modal');
    let isDragging = false;
    let offset = { x: 0, y: 0 };
    let overlayRect = null;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        const rect = modalContent.getBoundingClientRect();
        overlayRect = overlay.getBoundingClientRect();

        // Calculate the internal click offset
        offset.x = e.clientX - rect.left;
        offset.y = e.clientY - rect.top;

        // Set position relative to its container (overlay)
        let leftPx = rect.left - overlayRect.left;
        let topPx = rect.top - overlayRect.top;

        // Remove transitions while dragging
        modalContent.style.animation = 'none';
        modalContent.style.transition = 'none';

        // Change transform to simple positioning
        modalContent.style.transform = 'none';
        modalContent.style.left = leftPx + 'px';
        modalContent.style.top = topPx + 'px';
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging || !overlayRect) return;

        let newLeft = e.clientX - offset.x - overlayRect.left;
        let newTop = e.clientY - offset.y - overlayRect.top;

        modalContent.style.left = newLeft + 'px';
        modalContent.style.top = newTop + 'px';
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
})();

function animateCardThrow(sourceEl, cardObj, turnOwner, callback) {
    if (!sourceEl) {
        callback();
        return;
    }
    const startRect = sourceEl.getBoundingClientRect();
    const floorRect = floorAreaEl.getBoundingClientRect();

    const targetX = floorRect.left + floorRect.width / 2 - startRect.width / 2;
    const targetY = floorRect.top + floorRect.height / 2 - startRect.height / 2;

    const flyingCard = document.createElement('img');
    flyingCard.src = cardObj.imgSrc;
    flyingCard.className = 'card-img';
    flyingCard.style.position = 'fixed';
    flyingCard.style.left = `${startRect.left}px`;
    flyingCard.style.top = `${startRect.top}px`;
    flyingCard.style.zIndex = '9999';
    flyingCard.style.transition = 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)';
    flyingCard.style.margin = '0';
    flyingCard.style.transform = 'scale(1)';
    flyingCard.style.pointerEvents = 'none';

    sourceEl.style.visibility = 'hidden';
    document.body.appendChild(flyingCard);

    // Force reflow
    flyingCard.getBoundingClientRect();

    const randomRotation = (Math.random() - 0.5) * 40;

    flyingCard.style.left = `${targetX}px`;
    flyingCard.style.top = `${targetY}px`;
    flyingCard.style.transform = `scale(1.1) rotate(${randomRotation}deg)`;

    flyingCard.addEventListener('transitionend', () => {
        flyingCard.remove();
        sourceEl.style.visibility = 'visible';
        callback();
    }, { once: true });
}

// Show selection UI
function showCardSelection(options, onSelect) {
    const overlay = document.getElementById('card-selection-overlay');
    const container = document.getElementById('selection-cards');
    container.innerHTML = '';

    options.forEach(card => {
        const img = document.createElement('img');
        img.src = card.imgSrc;
        img.className = 'card-img selectable-card';
        img.addEventListener('click', () => {
            overlay.style.display = 'none';
            onSelect(card);
        });
        container.appendChild(img);
    });

    overlay.style.display = 'flex';
}

function processGameEndWager(winnerIndex, finalScore, scores) {
    let totalWon = 0;
    let details = [];

    players.forEach((p, idx) => {
        if (idx === winnerIndex) return;

        let multiplier = 1;
        let pBak = [];
        let winnerScore = scores[winnerIndex];
        let pScore = scores[idx];

        if (winnerScore.gwang > 0 && pScore.gwangCount === 0) {
            multiplier *= 2;
            pBak.push("광박");
        }
        if (winnerScore.pi > 0 && pScore.piCount > 0 && pScore.piCount <= 5) {
            multiplier *= 2;
            pBak.push("피박");
        }
        if (p.goCount > 0) {
            multiplier *= 2;
            pBak.push("고박");
        }

        let amount = finalScore * multiplier * 1000; // 1,000 won per point
        if (p.money < amount) amount = p.money;

        p.money -= amount;
        players[winnerIndex].money += amount;
        totalWon += amount;

        let name = idx === 0 ? "나" : (idx === 1 ? "컴1" : "컴2");
        details.push(`${name}: -${amount.toLocaleString()}원${pBak.length > 0 ? " (" + pBak.join(",") + ")" : ""}`);
    });

    // Update persistent money
    playerMoney = players[0].money;
    com1Money = players[1].money;
    com2Money = players[2].money;
    moneyEls.forEach((el, idx) => el.innerText = players[idx].money.toLocaleString());

    return `[결과] 총 ${totalWon.toLocaleString()}원 획득!<br>${details.join("<br>")}`;
}

// Event Listeners
btnDeal.addEventListener('click', dealCards);
document.getElementById('btn-shake').addEventListener('click', function () {
    if (currentTurnIndex === 0 && !isDealing) {
        const month = parseInt(this.dataset.month);
        executeShake(0, month);
    }
});

document.getElementById('deck').addEventListener('click', () => {
    if (currentTurnIndex !== 0 || isDealing) return;

    if (window.waitingForGiri) {
        window.waitingForGiri = false;
        document.getElementById('deck').classList.remove('clickable-deck');
        animateGiriCard(0);
    } else if (players[0].emptyTurns > 0) {
        handleEmptyTurn(0);
    }
});

// Inject keyframe animation for Event Alerts
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeOutUp {
    0% { opacity: 1; transform: translate(-50%, -50%); }
    100% { opacity: 0; transform: translate(-50%, -150%); }
}
`;
document.head.appendChild(style);

// Start with initialized empty board
initGame();

// --- Go/Stop Logic ---
function promptGoStop(turnOwnerIndex, currentScore) {
    if (turnOwnerIndex === 0) {
        document.getElementById('gostop-message').innerText = `${currentScore}점이 났습니다! 고(Go) 하시겠습니까?`;
        document.getElementById('gostop-selection-overlay').style.display = 'flex';

        let goBtn = document.getElementById('btn-go');
        let stopBtn = document.getElementById('btn-stop');

        let clonedGo = goBtn.cloneNode(true);
        let clonedStop = stopBtn.cloneNode(true);
        goBtn.parentNode.replaceChild(clonedGo, goBtn);
        stopBtn.parentNode.replaceChild(clonedStop, stopBtn);

        clonedGo.addEventListener('click', () => handleGo(0));
        clonedStop.addEventListener('click', () => handleStop(0));
    } else {
        setTimeout(() => playComGoStop(turnOwnerIndex, currentScore), 1500);
    }
}

function handleGo(turnOwnerIndex) {
    document.getElementById('gostop-selection-overlay').style.display = 'none';

    const p = players[turnOwnerIndex];
    p.goCount++;
    p.maxScore = calculateScore(p.collected, turnOwnerIndex).total;

    let badge = goBadgeEls[turnOwnerIndex];
    if (badge) {
        badge.style.display = 'inline';
        badge.innerText = `${p.goCount}고`;
    }

    showEventAlert(`${p.goCount}고!`, turnOwnerIndex === 0 ? 'player' : 'com');
    setTimeout(() => proceedToNextTurn(turnOwnerIndex), 1500);
}

function handleStop(turnOwnerIndex) {
    document.getElementById('gostop-selection-overlay').style.display = 'none';
    showEventAlert('스톱!', turnOwnerIndex === 0 ? 'player' : 'com');
    setTimeout(() => endGame(turnOwnerIndex), 1500);
}

function playComGoStop(comIndex, currentScore) {
    let p = players[comIndex];
    if (currentScore >= 7 || p.goCount >= 2) {
        handleStop(comIndex);
    } else {
        if (Math.random() < 0.7) {
            handleGo(comIndex);
        } else {
            handleStop(comIndex);
        }
    }
}
