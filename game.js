/* ============================================
   PHOEBE'S MAGICAL GARDEN - Game Engine
   ============================================ */

// --- Configuration ---
const CFG = {
    WORLD_W: 2400, WORLD_H: 1800,
    CHAR_W: 48, CHAR_H: 64,
    SPEED: 3.2,
    PROXIMITY: 80,
    START_X: 1176, START_Y: 1650,
};

// --- 20 Flower Data ---
const FLOWERS = [
    // 10 Common
    {
        id: 0, name: "Rose", emoji: "🌹", rarity: "Common", color: "#e63946",
        desc: "The timeless symbol of love! Roses have been cultivated for over 5,000 years. There are more than 30,000 varieties across the world, each carrying its own meaning.",
        fact: "Roses are related to apples, raspberries, and cherries — they're all in the Rosaceae family!",
        x: 1200, y: 1150
    },
    {
        id: 1, name: "Sunflower", emoji: "🌻", rarity: "Common", color: "#f4a300",
        desc: "These cheerful giants can grow up to 12 feet tall! They're heliotropic — young sunflowers follow the sun across the sky from east to west every day.",
        fact: "A single sunflower head can contain up to 2,000 individual seeds arranged in perfect Fibonacci spirals!",
        x: 1200, y: 1450
    },
    {
        id: 2, name: "Tulip", emoji: "🌷", rarity: "Common", color: "#e84393",
        desc: "Elegant and iconic! During the 1630s Dutch 'Tulip Mania', a single tulip bulb could cost more than a house. They come in almost every color except true blue.",
        fact: "Tulip petals are edible and were eaten during World War II when food was scarce in the Netherlands.",
        x: 500, y: 1200
    },
    {
        id: 3, name: "Daisy", emoji: "🌼", rarity: "Common", color: "#fdcb6e",
        desc: "Pure and delightful! The name 'daisy' comes from 'day's eye' because the flower opens at dawn and closes at dusk. They represent innocence and new beginnings.",
        fact: "Daisies are actually two flowers in one — the white petals are one flower, and the yellow center is made up of tiny flowers!",
        x: 1900, y: 1200
    },
    {
        id: 4, name: "Lavender", emoji: "🪻", rarity: "Common", color: "#a29bfe",
        desc: "The queen of calm! Lavender has been used for over 2,500 years for its heavenly scent. Ancient Egyptians used it in mummification, and Romans used it to scent their baths.",
        fact: "Lavender is actually a member of the mint family! Its name comes from the Latin 'lavare' meaning 'to wash'.",
        x: 600, y: 1000
    },
    {
        id: 5, name: "Marigold", emoji: "🏵️", rarity: "Common", color: "#e17055",
        desc: "The garden's golden guardian! Marigolds are natural pest repellers — they protect nearby plants by driving away harmful insects with their strong scent.",
        fact: "In Mexican culture, marigolds are the 'Flower of the Dead', used to guide spirits during Día de los Muertos celebrations.",
        x: 1800, y: 1000
    },
    {
        id: 6, name: "Hibiscus", emoji: "🌺", rarity: "Common", color: "#fd79a8",
        desc: "Tropical paradise in a petal! Hibiscus flowers only last one day but the plant produces new blooms continuously. They're used worldwide to make delicious tea.",
        fact: "In Malaysia, the hibiscus is the national flower and appears on their coins and currency!",
        x: 400, y: 780
    },
    {
        id: 7, name: "Daffodil", emoji: "🌼", rarity: "Common", color: "#ffeaa7",
        desc: "Spring's golden trumpet! Daffodils are among the first flowers to bloom in spring, often pushing through snow. They symbolize rebirth and new beginnings.",
        fact: "Daffodils are mildly toxic — other cut flowers placed with daffodils in a vase will wilt faster due to the sap they release!",
        x: 2000, y: 780
    },
    {
        id: 8, name: "Peony", emoji: "🌸", rarity: "Common", color: "#fab1a0",
        desc: "The romantic showstopper! Peonies can live for over 100 years and their blooms are absolutely magnificent. They're a symbol of prosperity in Chinese culture.",
        fact: "Ants are often found on peony buds — they're attracted to the sweet nectar and actually help the flowers open!",
        x: 840, y: 1150
    },
    {
        id: 9, name: "Lily", emoji: "💮", rarity: "Common", color: "#dfe6e9",
        desc: "Grace personified! Lilies have been associated with purity and refined beauty throughout history. The Madonna Lily has been cultivated for over 3,000 years.",
        fact: "Lilies are among the few flowers that are extremely toxic to cats — even the pollen can cause kidney failure!",
        x: 1560, y: 1150
    },
    // 10 Rare & Beautiful
    {
        id: 10, name: "Middlemist Red", emoji: "🌺", rarity: "Rare", color: "#ff6b6b",
        desc: "Oh my! This is the RAREST flower on Earth! Only two known plants exist — one in a New Zealand garden and one in a British greenhouse. It looks like a deep pink rose but is actually a camellia.",
        fact: "It was brought from China to England by John Middlemist in 1804, and has since gone completely extinct in the wild!",
        x: 600, y: 620
    },
    {
        id: 11, name: "Ghost Orchid", emoji: "🪷", rarity: "Rare", color: "#b2bec3",
        desc: "The phantom of the flower world! This ethereal orchid has no leaves and appears to float in air. It only grows in specific swamps in Florida and Cuba.",
        fact: "The Ghost Orchid is nearly impossible to cultivate — it depends on a specific fungus for nutrients and a specific moth for pollination!",
        x: 1800, y: 620
    },
    {
        id: 12, name: "Kadupul", emoji: "💮", rarity: "Rare", color: "#dfe6e9",
        desc: "The Queen of the Night! This magical flower from Sri Lanka blooms only at midnight and wilts before dawn. It's considered priceless because it cannot survive being picked.",
        fact: "In Japanese culture, this flower represents the transient nature of life. It's said that the moment it blooms is the most beautiful in nature.",
        x: 420, y: 460
    },
    {
        id: 13, name: "Juliet Rose", emoji: "🌹", rarity: "Rare", color: "#ff9ff3",
        desc: "The £3 million rose! It took renowned breeder David Austin 15 years to create this peach-pink masterpiece. It debuted at the Chelsea Flower Show in 2006.",
        fact: "The Juliet Rose is the most expensive rose ever developed. Its soft peach petals unfold in the most perfectly arranged layers!",
        x: 1980, y: 460
    },
    {
        id: 14, name: "Chocolate Cosmos", emoji: "🏵️", rarity: "Rare", color: "#6c3428",
        desc: "Yes, it really smells like chocolate! This dark reddish-brown flower is nearly extinct in the wild. Every Chocolate Cosmos alive today is a clone of a single surviving plant.",
        fact: "The original wild species is extinct — all existing plants are non-fertile clones propagated through tissue culture since 1902!",
        x: 840, y: 520
    },
    {
        id: 15, name: "Blue Himalayan Poppy", emoji: "🪻", rarity: "Rare", color: "#0984e3",
        desc: "A mythical jewel from the mountains! This stunning turquoise-blue flower grows naturally only in the high meadows of the Himalayas, above 10,000 feet elevation.",
        fact: "These poppies are notoriously difficult to grow outside their native habitat — they need cool, moist conditions that mimic misty mountain peaks!",
        x: 1560, y: 520
    },
    {
        id: 16, name: "Corpse Flower", emoji: "🪷", rarity: "Rare", color: "#6c5ce7",
        desc: "The dramatic giant! Rafflesia produces the largest individual flower in the world, up to 3 feet across. It blooms only once every 7-10 years and the event draws crowds worldwide!",
        fact: "Despite its name, the 'corpse' smell only lasts 24-48 hours and is designed to attract carrion flies for pollination!",
        x: 500, y: 300
    },
    {
        id: 17, name: "Jade Vine", emoji: "🌿", rarity: "Rare", color: "#00b894",
        desc: "Nature's turquoise treasure! These stunning claw-shaped flowers hang in clusters up to 3 feet long. Their incredible blue-green color is almost unbelievable!",
        fact: "Jade Vines are pollinated by bats! The flowers glow luminescent at night to attract their bat pollinators.",
        x: 1900, y: 300
    },
    {
        id: 18, name: "Parrot's Beak", emoji: "🌺", rarity: "Rare", color: "#e17055",
        desc: "Extinct in the wild since 1884, this Canary Islands gem survives only in cultivation. Its beak-shaped flowers are a brilliant orange-red that look like a parrot's curved bill.",
        fact: "Scientists are now trying to use related species to cross-breed and reintroduce a hardy version back to the Canary Islands!",
        x: 1000, y: 280
    },
    {
        id: 19, name: "Night-Blooming Cereus", emoji: "🌸", rarity: "Rare", color: "#ffeaa7",
        desc: "The Queen of the Desert! This incredible cactus flower blooms only ONE night per year, filling the desert air with an intoxicating sweet fragrance before wilting at sunrise.",
        fact: "In some cultures, seeing a Night-Blooming Cereus flower is considered a sign of great luck. People hold 'cereus parties' to watch them bloom!",
        x: 1400, y: 280
    },
];

// --- World Layout ---
const PATHS = [
    { x: 1104, y: 240, w: 192, h: 1512 },   // main vertical
    { x: 240, y: 1392, w: 1920, h: 192 },    // bottom horizontal
    { x: 240, y: 864, w: 1920, h: 192 },     // middle horizontal
    { x: 240, y: 384, w: 1920, h: 192 },     // top horizontal
    { x: 240, y: 384, w: 192, h: 1200 },     // left vertical
    { x: 1968, y: 384, w: 192, h: 1200 },    // right vertical
    { x: 720, y: 1056, w: 192, h: 336 },     // left branch down
    { x: 1488, y: 1056, w: 192, h: 336 },    // right branch down
    { x: 720, y: 576, w: 192, h: 288 },      // left branch up
    { x: 1488, y: 576, w: 192, h: 288 },     // right branch up
];

const FENCES = [
    { x: 0, y: 0, w: 2400, h: 48 },         // top
    { x: 0, y: 1752, w: 1056, h: 48 },      // bottom-left
    { x: 1344, y: 1752, w: 1056, h: 48 },   // bottom-right
    { x: 0, y: 0, w: 48, h: 1800 },         // left
    { x: 2352, y: 0, w: 48, h: 1800 },      // right
];

const TREES = [
    { x: 120, y: 100 }, { x: 300, y: 120 }, { x: 100, y: 400 }, { x: 100, y: 700 }, { x: 100, y: 1000 }, { x: 100, y: 1300 },
    { x: 2240, y: 100 }, { x: 2100, y: 120 }, { x: 2260, y: 400 }, { x: 2260, y: 700 }, { x: 2260, y: 1000 }, { x: 2260, y: 1300 },
    { x: 500, y: 100 }, { x: 700, y: 80 }, { x: 900, y: 100 }, { x: 1500, y: 100 }, { x: 1700, y: 80 }, { x: 1900, y: 100 },
    { x: 650, y: 700 }, { x: 1750, y: 700 }, { x: 650, y: 1300 }, { x: 1750, y: 1300 },
];

const POND = { x: 1100, y: 730, w: 200, h: 140 };
const FOUNTAIN = { x: 1150, y: 910, w: 100, h: 100 };

// --- Game State ---
const state = {
    cx: CFG.START_X, cy: CFG.START_Y,
    dir: 'down', moving: false,
    keys: {}, started: false, popupOpen: false,
    nearFlower: null,
};

// --- DOM References ---
let viewport, world, charEl, welcomeScreen, dialogueText, enterBtn, dialogueCursor;
let flowerPopup, popupEmoji, popupName, popupRarity, popupDesc, popupFact, popupClose;
let mobileControls, interactionHint, hintText;
let isMobile = false;

// --- Initialization ---
function init() {
    viewport = document.getElementById('viewport');
    world = document.getElementById('world');
    welcomeScreen = document.getElementById('welcome-screen');
    dialogueText = document.getElementById('dialogue-text');
    dialogueCursor = document.getElementById('dialogue-cursor');
    enterBtn = document.getElementById('enter-btn');
    flowerPopup = document.getElementById('flower-popup');
    popupEmoji = document.getElementById('popup-emoji');
    popupName = document.getElementById('popup-name');
    popupRarity = document.getElementById('popup-rarity');
    popupDesc = document.getElementById('popup-desc');
    popupFact = document.getElementById('popup-fact');
    popupClose = document.getElementById('popup-close');
    mobileControls = document.getElementById('mobile-controls');
    interactionHint = document.getElementById('interaction-hint');
    hintText = document.getElementById('hint-text');

    isMobile = 'ontouchstart' in window || window.innerWidth < 768;
    createWelcomeParticles();
    showWelcome();
    setupControls();
}

// --- Welcome Screen ---
function createWelcomeParticles() {
    const container = document.getElementById('welcome-particles');
    const petals = ['🌸', '🌺', '🌹', '🌷', '💮', '🌼', '✨', '💫'];
    for (let i = 0; i < 25; i++) {
        const p = document.createElement('span');
        p.className = 'welcome-particle';
        p.textContent = petals[Math.floor(Math.random() * petals.length)];
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 6 + 's';
        p.style.animationDuration = (4 + Math.random() * 4) + 's';
        p.style.fontSize = (14 + Math.random() * 16) + 'px';
        container.appendChild(p);
    }
}

function showWelcome() {
    const msg = "Hi there, I'm Mimma! 🌸 Welcome to my garden! I've been growing the most beautiful flowers from all around the world. Some are so rare, you won't believe they exist! Let me show you around! I promise you'll fall in love with every single one! Ready?";
    typeWriter(msg, dialogueText, () => {
        enterBtn.classList.remove('hidden');
        dialogueCursor.style.display = 'none';
    });
    enterBtn.addEventListener('click', enterGarden);
}

function typeWriter(text, el, cb) {
    let i = 0;
    el.textContent = '';
    const interval = setInterval(() => {
        el.textContent += text[i]; i++;
        if (i >= text.length) { clearInterval(interval); if (cb) cb(); }
    }, 15);
}

function enterGarden() {
    welcomeScreen.style.transition = 'opacity 0.8s';
    welcomeScreen.style.opacity = '0';
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        viewport.classList.add('active');
        checkMobileControls();
        state.started = true;
        buildWorld();
        createCharacter();
        updateCamera();
        createPetals();
        requestAnimationFrame(gameLoop);
    }, 800);
}

function checkMobileControls() {
    isMobile = 'ontouchstart' in window || window.innerWidth < 900;
    if (isMobile && state.started) mobileControls.classList.remove('hidden');
    else if (!isMobile && state.started) mobileControls.classList.add('hidden');
}

// --- Build World ---
function buildWorld() {
    // Paths
    PATHS.forEach(p => {
        const el = document.createElement('div');
        el.className = 'tile-path';
        Object.assign(el.style, { left: p.x + 'px', top: p.y + 'px', width: p.w + 'px', height: p.h + 'px' });
        world.appendChild(el);
    });
    // Fences
    FENCES.forEach(f => {
        const el = document.createElement('div');
        el.className = 'tile-fence';
        Object.assign(el.style, { left: f.x + 'px', top: f.y + 'px', width: f.w + 'px', height: f.h + 'px' });
        world.appendChild(el);
    });
    // Pond
    const pond = document.createElement('div');
    pond.className = 'tile-water';
    Object.assign(pond.style, { left: POND.x + 'px', top: POND.y + 'px', width: POND.w + 'px', height: POND.h + 'px' });
    world.appendChild(pond);
    // Fountain
    const ft = document.createElement('div');
    ft.className = 'fountain';
    Object.assign(ft.style, { left: FOUNTAIN.x + 'px', top: FOUNTAIN.y + 'px', width: FOUNTAIN.w + 'px', height: FOUNTAIN.h + 'px' });
    ft.innerHTML = '<div class="fountain-base"><div class="fountain-water"></div></div>';
    world.appendChild(ft);
    // Trees
    TREES.forEach(t => {
        const el = document.createElement('div');
        el.className = 'tile-tree';
        Object.assign(el.style, { left: t.x + 'px', top: t.y + 'px' });
        el.innerHTML = '<div class="canopy"></div><div class="trunk"></div>';
        world.appendChild(el);
    });
    // Gate
    const gate = document.createElement('div');
    gate.className = 'garden-gate';
    Object.assign(gate.style, { left: '1080px', top: '1700px', width: '240px', height: '80px' });
    gate.innerHTML = "<span>🌸 MIMMA'S GARDEN 🌸</span>";
    world.appendChild(gate);
    // Signs
    addSign(340, 1340, "🌹 Common Flowers →");
    addSign(1660, 1340, "← Common Flowers 🌻");
    addSign(340, 560, "🌸 Rare Flowers →");
    addSign(1660, 560, "← Rare Flowers 💎");
    addSign(1060, 200, "✨ Mimma's Magical Garden ✨");
    // Flowerbeds
    const beds = [
        { x: 400, y: 1100, w: 200, h: 200 }, { x: 1800, y: 1100, w: 200, h: 200 },
        { x: 350, y: 700, w: 200, h: 200 }, { x: 1850, y: 700, w: 200, h: 200 },
        { x: 400, y: 350, w: 250, h: 250 }, { x: 1750, y: 350, w: 250, h: 250 },
        { x: 750, y: 400, w: 200, h: 200 }, { x: 1450, y: 400, w: 200, h: 200 },
        { x: 900, y: 200, w: 200, h: 200 }, { x: 1300, y: 200, w: 200, h: 200 },
    ];
    beds.forEach(b => {
        const el = document.createElement('div');
        el.className = 'tile-flowerbed';
        Object.assign(el.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });
        world.appendChild(el);
    });
    // Decorative grass tufts
    const grassPositions = [
        { x: 150, y: 500 }, { x: 300, y: 650 }, { x: 180, y: 900 }, { x: 250, y: 1100 }, { x: 100, y: 1500 },
        { x: 2200, y: 500 }, { x: 2100, y: 650 }, { x: 2250, y: 900 }, { x: 2200, y: 1100 }, { x: 2300, y: 1500 },
        { x: 500, y: 200 }, { x: 700, y: 350 }, { x: 900, y: 250 }, { x: 1100, y: 150 }, { x: 1300, y: 250 },
        { x: 1500, y: 350 }, { x: 1700, y: 200 }, { x: 1900, y: 250 }, { x: 600, y: 500 }, { x: 1400, y: 500 },
        { x: 450, y: 900 }, { x: 650, y: 850 }, { x: 1350, y: 850 }, { x: 1550, y: 900 }, { x: 750, y: 1200 },
        { x: 1250, y: 1200 }, { x: 450, y: 1350 }, { x: 650, y: 1500 }, { x: 1350, y: 1500 }, { x: 1550, y: 1350 },
        { x: 800, y: 650 }, { x: 1600, y: 650 }, { x: 950, y: 400 }, { x: 1450, y: 400 }, { x: 1050, y: 600 },
        { x: 1350, y: 600 }, { x: 550, y: 1600 }, { x: 1850, y: 1600 }, { x: 350, y: 1650 }, { x: 2050, y: 1650 }
    ];
    grassPositions.forEach(g => {
        const el = document.createElement('span');
        el.className = 'grass-tuft';
        el.textContent = ['🌾', '🌱', '☘️'][Math.floor(Math.random() * 3)];
        Object.assign(el.style, { position: 'absolute', left: g.x + 'px', top: g.y + 'px', fontSize: (10 + Math.random() * 8) + 'px', opacity: '0.6', pointerEvents: 'none', zIndex: '1' });
        world.appendChild(el);
    });
    // Small mushrooms
    [{ x: 200, y: 550 }, { x: 2240, y: 550 }, { x: 300, y: 1550 }, { x: 2100, y: 1550 }, { x: 680, y: 380 }, { x: 1720, y: 380 }, { x: 150, y: 1200 }, { x: 2260, y: 1200 }].forEach(m => {
        const el = document.createElement('span');
        el.className = 'mushroom-decor';
        el.textContent = '🍄';
        Object.assign(el.style, { position: 'absolute', left: m.x + 'px', top: m.y + 'px', fontSize: '14px', opacity: '0.7', pointerEvents: 'none', zIndex: '2' });
        world.appendChild(el);
    });
    // Butterflies
    [{ x: 500, y: 400 }, { x: 1900, y: 400 }, { x: 700, y: 900 }, { x: 1700, y: 900 }, { x: 800, y: 300 }, { x: 1600, y: 300 }].forEach((b, i) => {
        const el = document.createElement('span');
        el.className = 'butterfly-decor';
        el.textContent = '🦋';
        Object.assign(el.style, { position: 'absolute', left: b.x + 'px', top: b.y + 'px', fontSize: '16px', pointerEvents: 'none', zIndex: '12', animation: `butterflyFloat ${4 + Math.random() * 3}s ease-in-out infinite alternate`, animationDelay: (i * 0.8) + 's' });
        world.appendChild(el);
    });
    // Small stepping stones along paths
    [{ x: 1140, y: 400 }, { x: 1160, y: 600 }, { x: 1130, y: 800 }, { x: 1170, y: 1000 }, { x: 1140, y: 1200 }, { x: 1160, y: 1400 }, { x: 400, y: 930 }, { x: 600, y: 950 }, { x: 800, y: 920 }, { x: 1600, y: 930 }, { x: 1800, y: 950 }].forEach(s => {
        const el = document.createElement('div');
        el.className = 'stepping-stone';
        Object.assign(el.style, { position: 'absolute', left: s.x + 'px', top: s.y + 'px', width: (12 + Math.random() * 8) + 'px', height: (10 + Math.random() * 6) + 'px', background: 'radial-gradient(ellipse, #b8a67a, #9a8a60)', borderRadius: '50%', opacity: '0.4', pointerEvents: 'none', zIndex: '1', boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.2), 0 1px 2px rgba(0,0,0,0.2)' });
        world.appendChild(el);
    });
    // Flowers
    FLOWERS.forEach(f => {
        const el = document.createElement('div');
        el.className = 'flower';
        el.dataset.id = f.id;
        const isRare = f.rarity === 'Rare';
        Object.assign(el.style, { left: f.x + 'px', top: f.y + 'px' });
        el.innerHTML = `
            <div class="flower-glow" style="background:${f.color}"></div>
            <div class="flower-pedestal ${isRare ? 'rare' : 'common'}">
                <div class="flower-stem"></div>
                <div class="flower-head" style="background:${f.color}; box-shadow: 0 0 12px ${f.color}80">
                    <span class="flower-emoji" style="animation-delay:${Math.random() * 2}s">${f.emoji}</span>
                </div>
            </div>
            <div class="flower-label">${f.name}</div>
            ${isRare ? '<div class="rare-sparkle">✦</div>' : ''}`;
        el.addEventListener('click', () => onFlowerClick(f));
        el.addEventListener('touchend', (e) => { e.preventDefault(); onFlowerClick(f); });
        world.appendChild(el);
    });
}

function addSign(x, y, text) {
    const el = document.createElement('div');
    el.className = 'garden-sign';
    Object.assign(el.style, { left: x + 'px', top: y + 'px' });
    el.textContent = text;
    world.appendChild(el);
}

// --- Character ---
function createCharacter() {
    charEl = document.createElement('div');
    charEl.className = 'character';
    charEl.innerHTML = `<img src="assets/phoebe.png" alt="Mimma"><div class="character-name">Mimma</div>`;
    Object.assign(charEl.style, { left: state.cx + 'px', top: state.cy + 'px' });
    world.appendChild(charEl);
}

// --- Controls ---
function setupControls() {
    // Keyboard
    document.addEventListener('keydown', e => {
        if (!state.started || state.popupOpen) {
            if (state.popupOpen && (e.key === 'Escape' || e.key === ' ')) hidePopup();
            return;
        }
        state.keys[e.key] = true;
        if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            if (state.nearFlower) onFlowerClick(state.nearFlower);
        }
    });
    document.addEventListener('keyup', e => { state.keys[e.key] = false; });

    // Mobile D-pad
    document.querySelectorAll('.dpad-btn').forEach(btn => {
        const dir = btn.dataset.dir;
        const start = () => {
            if (dir === 'interact') {
                if (state.nearFlower) onFlowerClick(state.nearFlower);
            } else { state.keys[dirToKey(dir)] = true; }
        };
        const end = () => { if (dir !== 'interact') state.keys[dirToKey(dir)] = false; };
        btn.addEventListener('touchstart', e => { e.preventDefault(); start(); });
        btn.addEventListener('touchend', e => { e.preventDefault(); end(); });
        btn.addEventListener('mousedown', start);
        btn.addEventListener('mouseup', end);
        btn.addEventListener('mouseleave', end);
    });
    // Popup close
    popupClose.addEventListener('click', hidePopup);
    document.querySelector('.popup-overlay')?.addEventListener('click', hidePopup);
}

function dirToKey(d) {
    return { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[d];
}

// --- Collision Detection ---
function isBlocked(x, y) {
    const cw = CFG.CHAR_W * 0.6, ch = CFG.CHAR_H * 0.4;
    const cx = x + (CFG.CHAR_W - cw) / 2, cy = y + CFG.CHAR_H - ch;
    // World bounds
    if (cx < 48 || cx + cw > CFG.WORLD_W - 48 || cy < 48 || cy + ch > CFG.WORLD_H - 48) return true;
    // Fences
    for (const f of FENCES) { if (rectsOverlap(cx, cy, cw, ch, f.x, f.y, f.w, f.h)) return true; }
    // Trees (trunk area)
    for (const t of TREES) { if (rectsOverlap(cx, cy, cw, ch, t.x + 24, t.y + 52, 16, 28)) return true; }
    // Pond
    if (rectsOverlap(cx, cy, cw, ch, POND.x + 10, POND.y + 10, POND.w - 20, POND.h - 20)) return true;
    // Fountain
    if (rectsOverlap(cx, cy, cw, ch, FOUNTAIN.x, FOUNTAIN.y, FOUNTAIN.w, FOUNTAIN.h)) return true;
    return false;
}

function rectsOverlap(x1, y1, w1, h1, x2, y2, w2, h2) {
    return x1 < x2 + w2 && x1 + w1 > x2 && y1 < y2 + h2 && y1 + h1 > y2;
}

// --- Game Loop ---
function gameLoop() {
    if (!state.started) return;
    updateCharacter();
    updateCamera();
    checkProximity();
    requestAnimationFrame(gameLoop);
}

function updateCharacter() {
    if (state.popupOpen) return;
    let dx = 0, dy = 0;
    if (state.keys['ArrowUp'] || state.keys['w'] || state.keys['W']) dy = -CFG.SPEED;
    if (state.keys['ArrowDown'] || state.keys['s'] || state.keys['S']) dy = CFG.SPEED;
    if (state.keys['ArrowLeft'] || state.keys['a'] || state.keys['A']) dx = -CFG.SPEED;
    if (state.keys['ArrowRight'] || state.keys['d'] || state.keys['D']) dx = CFG.SPEED;

    if (dx !== 0 && dy !== 0) { dx *= 0.707; dy *= 0.707; } // Normalize diagonal

    const wasMoving = state.moving;
    state.moving = dx !== 0 || dy !== 0;

    if (state.moving) {
        // Try X
        if (!isBlocked(state.cx + dx, state.cy)) state.cx += dx;
        // Try Y
        if (!isBlocked(state.cx, state.cy + dy)) state.cy += dy;
        // Direction
        if (Math.abs(dx) > Math.abs(dy)) state.dir = dx > 0 ? 'right' : 'left';
        else state.dir = dy > 0 ? 'down' : 'up';
    }

    charEl.style.left = state.cx + 'px';
    charEl.style.top = state.cy + 'px';

    // Walking animation
    if (state.moving && !wasMoving) charEl.classList.add('walking');
    else if (!state.moving && wasMoving) charEl.classList.remove('walking');

    // Direction
    charEl.classList.toggle('face-left', state.dir === 'left');
    charEl.classList.toggle('face-right', state.dir === 'right');
}

function updateCamera() {
    const vw = window.innerWidth, vh = window.innerHeight;
    let ox = vw / 2 - state.cx - CFG.CHAR_W / 2;
    let oy = vh / 2 - state.cy - CFG.CHAR_H / 2;
    // Clamp
    ox = Math.min(0, Math.max(vw - CFG.WORLD_W, ox));
    oy = Math.min(0, Math.max(vh - CFG.WORLD_H, oy));
    world.style.transform = `translate(${ox}px, ${oy}px)`;
}

function checkProximity() {
    const ccx = state.cx + CFG.CHAR_W / 2, ccy = state.cy + CFG.CHAR_H / 2;
    let nearest = null, nearDist = CFG.PROXIMITY;
    FLOWERS.forEach(f => {
        const fx = f.x + 20, fy = f.y + 20;
        const dist = Math.hypot(ccx - fx, ccy - fy);
        const el = document.querySelector(`.flower[data-id="${f.id}"]`);
        if (dist < nearDist) { nearest = f; nearDist = dist; el?.classList.add('nearby'); }
        else { el?.classList.remove('nearby'); }
    });
    state.nearFlower = nearest;
    if (nearest && !state.popupOpen) {
        interactionHint.classList.remove('hidden');
        hintText.innerHTML = isMobile
            ? 'Tap the flower or press <kbd>●</kbd>'
            : 'Press <kbd>Space</kbd> or click the flower';
    } else {
        interactionHint.classList.add('hidden');
    }
}

// --- Flower Popup ---
function onFlowerClick(flower) {
    if (state.popupOpen) return;
    const ccx = state.cx + CFG.CHAR_W / 2, ccy = state.cy + CFG.CHAR_H / 2;
    const dist = Math.hypot(ccx - (flower.x + 20), ccy - (flower.y + 20));
    if (dist > CFG.PROXIMITY * 1.5) return; // Too far
    showPopup(flower);
}

function showPopup(f) {
    state.popupOpen = true;
    popupEmoji.textContent = f.emoji;
    popupName.textContent = f.name;
    popupRarity.textContent = f.rarity;
    popupRarity.className = 'rarity-badge ' + f.rarity.toLowerCase();
    popupDesc.textContent = f.desc;
    popupFact.textContent = f.fact;
    flowerPopup.classList.remove('hidden');
    interactionHint.classList.add('hidden');
}

function hidePopup() {
    state.popupOpen = false;
    flowerPopup.classList.add('hidden');
}

// --- Floating Petals ---
function createPetals() {
    const petals = ['🌸', '🌺', '🌷', '💮', '🌼'];
    setInterval(() => {
        if (!state.started || state.popupOpen) return;
        const p = document.createElement('span');
        p.className = 'petal';
        p.textContent = petals[Math.floor(Math.random() * petals.length)];
        p.style.left = (state.cx - 100 + Math.random() * 300) + 'px';
        p.style.top = (state.cy - 50) + 'px';
        p.style.fontSize = (10 + Math.random() * 12) + 'px';
        p.style.animationDuration = (3 + Math.random() * 3) + 's';
        world.appendChild(p);
        setTimeout(() => p.remove(), 6000);
    }, 800);
}

// --- Start ---
window.addEventListener('DOMContentLoaded', init);
window.addEventListener('resize', () => { if (state.started) { updateCamera(); checkMobileControls(); } });
