// ============================================
// ULTIMATE VALENTINE'S PAGE - JAVASCRIPT
// Using reference logic from lovesulei/valentine-ask
// ============================================

// Elements
const noBtn1 = document.getElementById('noBtn1');
const noBtn2 = document.getElementById('noBtn2');
const noBtn3 = document.getElementById('noBtn3');
const yesButtons = document.querySelectorAll('.btn-yes');
const stages = document.querySelectorAll('.stage');
const startOverlay = document.getElementById('startOverlay');
const startBtn = document.getElementById('startBtn');
const musicControl = document.getElementById('musicControl');
const bgMusic = document.getElementById('bgMusic');
const speechBubble = document.getElementById('speechBubble');
const loveQuote = document.getElementById('loveQuote');
const heartsContainer = document.getElementById('heartsContainer');
const heartTrailContainer = document.getElementById('heartTrailContainer');
const attemptText = document.getElementById('attemptText');
const loveMessage = document.getElementById('loveMessage');
const confettiCanvas = document.getElementById('confettiCanvas');

// State
let currentStage = 1;
let noAttempts = 0;
let totalNoAttempts = 0;
let isMusicPlaying = false;
let speechTimeout = null;

const maxAttemptsPerStage = [0, 10, 6, 4, 0];

// Messages
const noButtonSpeech = [
    "Hey! Stop that! 😰",
    "Catch me if you can! 🏃‍♂️",
    "Nope nope nope! 🙈",
    "You can't click me! 😝",
    "Please just say yes! 🥺",
    "Why are you doing this?! 💔",
    "Just click Yes already! 💕"
];

const desperateMessages = [
    "",
    "Please don't make me sad... 🥺",
    "The button is scared of you! 😰",
    "Are you breaking my heart? 💔",
    "You're being mean... 😢",
    "I'll be the best valentine! 🙏",
    "I'm going to cry now... 😭"
];

const successMessages = [
    "You just made me the happiest person ever! Every moment with you feels like a beautiful dream. 💖",
    "My heart is dancing! I promise to cherish every second with you. 💕",
    "This is the best day of my life! You've turned my world into the most beautiful love story. 💗",
    "I knew you'd say yes! This is just the beginning of our amazing journey together... 💝"
];

const loveQuotes = [
    "Love is not about how many days you've been together... 💕",
    "In a sea of people, my eyes always search for you 🌊",
    "You're the reason I smile 📱💗",
    "Together is my favorite place 🏠❤️"
];

const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '💞'];
const heartColors = ['#FF69B4', '#FF1493', '#FFB6C1', '#FF6B95', '#E31B5F'];

// ============================================
// NO BUTTON LOGIC - FROM REFERENCE REPO
// Uses transform translate to keep button in view
// ============================================

function setupNoButton(btn) {
    if (!btn) return;

    btn.addEventListener('mouseover', () => {
        noAttempts++;
        totalNoAttempts++;

        updateAttemptCounter();
        showSpeechBubble(btn);
        updateBearEmotion(); // Make bear react emotionally!

        if (noAttempts % 3 === 0) showLoveQuote();

        // Check stage advancement
        if (noAttempts >= maxAttemptsPerStage[currentStage]) {
            hideSpeechBubble();
            advanceStage();
            return;
        }

        // REFERENCE LOGIC: Use transform translate
        const distance = 150; // Fixed distance
        const angle = Math.random() * Math.PI * 2;

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        btn.style.transition = 'transform 0.3s ease';
        btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
}

// Make the bear cry and get emotional based on attempts
function updateBearEmotion() {
    const currentBear = document.querySelector('.stage.active .bear');
    if (!currentBear) return;

    // Add sad class to make bear shake
    currentBear.classList.add('sad');

    // Add crying eyes with tears
    const eyes = currentBear.querySelectorAll('.bear-eye');
    eyes.forEach(eye => {
        if (!eye.classList.contains('crying')) {
            eye.classList.add('crying');

            // Add tear elements if they don't exist
            if (!eye.querySelector('.tear')) {
                const tear1 = document.createElement('div');
                tear1.className = 'tear';
                const tear2 = document.createElement('div');
                tear2.className = 'tear delay';
                eye.appendChild(tear1);
                eye.appendChild(tear2);
            }
        }
    });

    // Change mouth to sad
    const mouth = currentBear.querySelector('.bear-mouth');
    if (mouth) mouth.classList.add('sad');

    // Change heart to broken after a few attempts
    if (totalNoAttempts >= 2) {
        const heart = currentBear.querySelector('.bear-heart');
        if (heart) {
            heart.classList.add('broken');
            heart.textContent = '💔';
        }
    }

    // Add tear puddle after more attempts
    if (totalNoAttempts >= 4 && !currentBear.querySelector('.tear-puddle')) {
        const puddle = document.createElement('div');
        puddle.className = 'tear-puddle';
        currentBear.appendChild(puddle);
    }
}

function updateAttemptCounter() {
    if (attemptText && noAttempts > 0 && noAttempts <= 6) {
        attemptText.textContent = desperateMessages[Math.min(noAttempts, desperateMessages.length - 1)];
    }
}

function showSpeechBubble(btn) {
    if (!speechBubble || !btn) return;

    const message = noButtonSpeech[totalNoAttempts % noButtonSpeech.length];
    speechBubble.textContent = message;

    const btnRect = btn.getBoundingClientRect();
    speechBubble.style.left = (btnRect.left + btnRect.width / 2) + 'px';
    speechBubble.style.top = (btnRect.top - 60) + 'px';
    speechBubble.style.transform = 'translateX(-50%)';
    speechBubble.classList.add('show');

    clearTimeout(speechTimeout);
    speechTimeout = setTimeout(() => speechBubble.classList.remove('show'), 1500);
}

function hideSpeechBubble() {
    if (speechBubble) speechBubble.classList.remove('show');
}

// ============================================
// STAGE MANAGEMENT
// ============================================

function advanceStage() {
    currentStage++;
    noAttempts = 0;

    stages.forEach(s => s.classList.remove('active'));

    const nextStage = document.getElementById(`stage${currentStage}`);
    if (nextStage) {
        nextStage.classList.add('active');

        // Setup next No button
        const noBtns = [noBtn1, noBtn2, noBtn3];
        const nextNoBtn = noBtns[currentStage - 1];
        if (nextNoBtn) {
            nextNoBtn.style.transform = 'translate(0, 0)';
            setupNoButton(nextNoBtn);
        }
    }
}

function showSuccessStage() {
    stages.forEach(s => s.classList.remove('active'));
    document.getElementById('stageSuccess').classList.add('active');

    if (loveMessage) {
        loveMessage.textContent = successMessages[Math.floor(Math.random() * successMessages.length)];
    }

    createHeartExplosion();
    startConfetti();
    startMassiveHeartRain();
    hideLoveQuote();
}

// ============================================
// LOVE QUOTES
// ============================================

function showLoveQuote() {
    if (!loveQuote) return;
    loveQuote.textContent = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
    loveQuote.classList.add('show');
    setTimeout(() => loveQuote.classList.remove('show'), 3000);
}

function hideLoveQuote() {
    if (loveQuote) loveQuote.classList.remove('show');
}

// ============================================
// FLOATING HEARTS
// ============================================

function createFloatingHeart() {
    if (!heartsContainer) return;
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 15 + 18) + 'px';
    heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 15000);
}

function startFloatingHearts() {
    for (let i = 0; i < 10; i++) setTimeout(createFloatingHeart, i * 300);
    setInterval(createFloatingHeart, 800);
}

// Heart trail on mouse move
document.addEventListener('mousemove', (e) => {
    if (!heartTrailContainer) return;
    if (Math.random() > 0.7) { // Only sometimes create hearts
        const heart = document.createElement('div');
        heart.className = 'trail-heart';
        heart.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.color = heartColors[Math.floor(Math.random() * heartColors.length)];
        heartTrailContainer.appendChild(heart);
        setTimeout(() => heart.remove(), 1000);
    }
});

function startMassiveHeartRain() {
    for (let i = 0; i < 30; i++) setTimeout(createFloatingHeart, i * 100);
}

// ============================================
// HEART EXPLOSION
// ============================================

function createHeartExplosion() {
    const explosion = document.getElementById('heartExplosion');
    if (!explosion) return;

    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'explosion-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

        const angle = (Math.PI * 2 * i) / 20;
        const distance = 80 + Math.random() * 80;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance + 'px');
        heart.style.animationDelay = (i * 0.05) + 's';

        explosion.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    }
}

// ============================================
// CONFETTI
// ============================================

function startConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const confetti = [];
    const colors = ['#FF69B4', '#FF1493', '#FFB6C1', '#ffd700', '#ffffff'];

    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * -confettiCanvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            angle: Math.random() * 360
        });
    }

    function animate() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        let active = false;

        confetti.forEach(p => {
            if (p.y < confettiCanvas.height + 20) {
                active = true;
                p.y += p.speed;
                p.x += Math.sin(p.y * 0.02);
                p.angle += 5;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle * Math.PI / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                ctx.restore();
            }
        });

        if (active) requestAnimationFrame(animate);
    }
    animate();
}

// ============================================
// MUSIC
// ============================================

function toggleMusic() {
    if (!bgMusic || !musicControl) return;

    if (isMusicPlaying) {
        bgMusic.pause();
        musicControl.classList.remove('playing');
        musicControl.querySelector('.music-text').textContent = 'Play Music';
        isMusicPlaying = false;
    } else {
        bgMusic.volume = 0.5;
        bgMusic.play().then(() => {
            musicControl.classList.add('playing');
            musicControl.querySelector('.music-text').textContent = 'Playing...';
            isMusicPlaying = true;
        }).catch(e => console.log('Music blocked'));
    }
}

function startExperience() {
    if (startOverlay) startOverlay.classList.add('hidden');

    if (bgMusic && musicControl) {
        bgMusic.volume = 0.5;
        bgMusic.play().then(() => {
            musicControl.classList.add('playing');
            musicControl.querySelector('.music-text').textContent = 'Playing...';
            isMusicPlaying = true;
        }).catch(e => console.log('Music autoplay blocked'));
    }
}

// ============================================
// INIT
// ============================================

function init() {
    // Start button
    if (startBtn) startBtn.addEventListener('click', startExperience);

    // Music control
    if (musicControl) musicControl.addEventListener('click', toggleMusic);

    // Setup first No button
    setupNoButton(noBtn1);

    // Setup Yes buttons
    yesButtons.forEach(btn => {
        if (btn) btn.addEventListener('click', showSuccessStage);
    });

    // Start hearts
    startFloatingHearts();

    // Resize handler
    window.addEventListener('resize', () => {
        if (confettiCanvas) {
            confettiCanvas.width = window.innerWidth;
            confettiCanvas.height = window.innerHeight;
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
