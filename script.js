// ======================== COMPREHENSIVE ROMANTIC WEBSITE SCRIPT ========================

// ======================== CONFIGURATION ========================
// EDIT: Add your images here (Google Drive or local paths)
const GALLERY_IMAGES = [
    'images/IMG-20250103-WA0022.jpg',
    'images/IMG-20250703-WA0003.jpg',
    'images/IMG-20251122-WA0018.jpg',
    'images/IMG-20251123-WA0003.jpg',
    'images/IMG-20251124-WA0033.jpg',
    'images/IMG-20251211-WA0029.jpg',
    'images/IMG-20251211-WA0044.jpg',
    'images/IMG-20251211-WA0056.jpg',
    'images/IMG-20251211-WA0077.jpg',
    'images/IMG-20251211-WA0085.jpg',
    'images/IMG-20251216-WA0005.jpg',
    'images/IMG-20251225-WA0063.jpg',
    'images/IMG-20251225-WA0064.jpg',
    'images/IMG-20251225-WA0065.jpg',
    'images/IMG-20260106-WA0016.jpg',
    'images/IMG-20260106-WA0017.jpg',
    'images/IMG-20260106-WA0018.jpg',
    'images/IMG-20260106-WA0019.jpg',
    'images/IMG-20260106-WA0020.jpg',
    'images/IMG-20260107-WA0002.jpg',
    'images/IMG-20260111-WA0021.jpg',
    'images/IMG-20260124-WA0000.jpg',
    'images/IMG-20260128-WA0015.jpg',
    'images/IMG-20260128-WA0019.jpg',
    'images/IMG-20260212-WA0006.jpg',
    'images/IMG-20260214-WA0001.jpg',
    'images/IMG-20260309-WA0090.jpg',
    'images/IMG-20260309-WA0092.jpg',
    'images/IMG-20260309-WA0096.jpg',
    'images/IMG-20260309-WA0111.jpg',
    'images/IMG-20260309-WA0112.jpg',
    'images/IMG-20260309-WA0114.jpg',
    'images/IMG-20260309-WA0116.jpg',
    'images/IMG-20260309-WA0125.jpg',
    'images/IMG-20260309-WA0128.jpg',
    'images/IMG-20260309-WA0216.jpg',
    'images/IMG-20260309-WA0217.jpg',
    'images/IMG-20260309-WA0218.jpg',
    'images/IMG-20260311-WA0025.jpg',
    'images/IMG-20260311-WA0028.jpg',
    'images/IMG-20260311-WA0029.jpg',
    'images/IMG20251129180900.jpg',
    'images/IMG20251129181558.jpg',
    'images/IMG20251129181610.jpg',
    'images/IMG20260213173408.jpg',
    'images/IMG20260304123604.jpg',
    'images/IMG20260309190818.jpg',
    'images/IMG20260309190824.jpg',
    'images/IMG20260309190835.jpg',
    'images/IMG20260312175845.jpg',
    'images/IMG20260312180044_BURST000_COVER.jpg',
    'images/IMG20260312180137.jpg',
    'images/Screenshot_2026-01-06-00-31-55-90_965bbf4d18d205f782c6b8409c5773a4.jpg',
    'images/Snapchat-96181394.jpg'
];

// EDIT: Main love letter text
const LOVE_LETTER = `Every moment with you feels like something out of a dream I never want to wake up from.

From the day you came into my life on 25 August 2022, everything changed.
You didn't just become a part of my life… you became my peace, my happiness, my home.

In your smile, I found comfort.
In your voice, I found calm.
And in your love, I found a reason to become better every single day.

No matter what happens, no matter where life takes us—
I promise to stand beside you, choose you, and love you… again and again.

Happy Birthday, my love ❤️
You are, and always will be… my everything.`;

// EDIT: Flip card data
const FLIP_CARDS_DATA = [
    { front: 'You are my peace', back: 'Your presence is my calm.' },
    { front: 'My favorite person', back: 'I always choose you.' },
    { front: 'My safe place', back: 'You make everything better.' },
    { front: 'Forever us', back: 'I want every tomorrow with you.' },
    { front: 'You complete me', back: 'Life feels whole with you.' },
    { front: 'My happiness', back: 'Your smile is everything.' }
];

// EDIT: Surprise message
const SURPRISE_MESSAGE = `HEY YOU ❤️

You are the most beautiful part of my life.

You made everything better.
You made me happier.
You made me complete.

You are loved.
You are special.
You are my everything.

Happy Birthday ❤️`;

// Optional: Hidden long-press surprise text
const LONG_PRESS_MESSAGE = `Psss... this message is unlocked with a long press ❤️\n
You are my dream come true and every beat of my heart is for you.`;

// EDIT: Floating messages
const FLOATING_MESSAGES = [
    'I love you ❤️',
    'You are my home',
    'Forever with you',
    'My everything',
    'Always choose you'
];

// ======================== INITIALIZATION ========================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initializeFloatingElements();
    initializeTypingEffect();
    initializeFlipCards();
    initializeGallery();
    initializeCounters();
    initializeSurpriseButton();
    initializeImageModal();
    playBackgroundMusic();
});

// ======================== SOUND EFFECTS ========================
function playClickSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = 600;
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        console.log('Audio not supported');
    }
}

function playBackgroundMusic() {
    // Optional: Add background.mp3 to music/ folder for continuous music
    const bgMusic = new Audio('music/background.mp3');
    bgMusic.loop = true;
    bgMusic.volume = 0.1;
    bgMusic.play().catch(() => {
        console.log('Background music file not found or autoplay blocked');
    });
}

// ======================== FLOATING ELEMENTS ========================
function initializeFloatingElements() {
    const container = document.getElementById('floatingContainer');

    // Create floating hearts
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (3 + Math.random() * 4) + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 11000);
    }, 1500);

    // Create floating messages
    setInterval(() => {
        const msg = document.createElement('div');
        msg.className = 'floating-message';
        msg.textContent = FLOATING_MESSAGES[Math.floor(Math.random() * FLOATING_MESSAGES.length)];
        msg.style.left = '-100px';
        msg.style.top = Math.random() * 100 + 'vh';
        msg.style.animationDuration = (7 + Math.random() * 5) + 's';
        container.appendChild(msg);
        setTimeout(() => msg.remove(), 12000);
    }, 3000);
}

// ======================== TYPING EFFECT FOR LOVE LETTER ========================
function initializeTypingEffect() {
    const typingEl = document.getElementById('typingText');
    let index = 0;

    function typeCharacter() {
        if (index < LOVE_LETTER.length) {
            typingEl.textContent += LOVE_LETTER.charAt(index);
            index++;
            setTimeout(typeCharacter, 50); // Typing speed (ms per character)
        }
    }

    // Start typing when user scrolls to the section
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && index === 0) {
            typeCharacter();
        }
    });

    observer.observe(document.getElementById('letter'));
}

// ======================== FLIP CARDS ========================
function initializeFlipCards() {
    const container = document.getElementById('flipCardsContainer');

    FLIP_CARDS_DATA.forEach((cardData) => {
        // Create flip card container
        const flipCard = document.createElement('div');
        flipCard.className = 'flip-card';

        // Create inner flip container
        const flipCardInner = document.createElement('div');
        flipCardInner.className = 'flip-card-inner';

        // Front side
        const front = document.createElement('div');
        front.className = 'flip-card-front';
        front.textContent = cardData.front;

        // Back side
        const back = document.createElement('div');
        back.className = 'flip-card-back';
        back.textContent = cardData.back;

        flipCardInner.appendChild(front);
        flipCardInner.appendChild(back);
        flipCard.appendChild(flipCardInner);

        // Add click event to flip
        flipCard.addEventListener('click', () => {
            flipCard.classList.toggle('flipped');
            playClickSound();
        });

        // Auto-flip on hover for desktop
        flipCard.addEventListener('mouseenter', () => {
            if (!flipCard.classList.contains('flipped')) {
                flipCard.classList.add('flipped');
            }
        });

        flipCard.addEventListener('mouseleave', () => {
            flipCard.classList.remove('flipped');
        });

        container.appendChild(flipCard);
    });
}

// ======================== GALLERY WITH MASONRY LAYOUT ========================
function initializeGallery() {
    const grid = document.getElementById('memoryGrid');

    GALLERY_IMAGES.forEach((imagePath, index) => {
        // Create memory item
        const memoryItem = document.createElement('div');
        memoryItem.className = 'memory-item';

        // Create image
        const img = document.createElement('img');
        img.src = imagePath;
        img.alt = `Memory ${index + 1}`;
        img.loading = 'lazy';

        // Create overlay
        const overlay = document.createElement('div');
        overlay.className = 'memory-overlay';

        const caption = document.createElement('div');
        caption.className = 'memory-caption';
        caption.textContent = 'Our moment ❤️';

        overlay.appendChild(caption);
        memoryItem.appendChild(img);
        memoryItem.appendChild(overlay);

        // Add click event to open modal
        memoryItem.addEventListener('click', () => {
            openImageModal(imagePath, `Memory ${index + 1}`);
            playClickSound();
        });

        grid.appendChild(memoryItem);
    });
}

// ======================== IMAGE MODAL ========================
function initializeImageModal() {
    const modal = document.getElementById('imageModal');
    const closeBtn = document.querySelector('.modal-close');

    closeBtn.addEventListener('click', () => {
        closeImageModal();
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeImageModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
}

function openImageModal(imageSrc, caption) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');

    modalImage.src = imageSrc;
    modalCaption.textContent = caption;
    modal.classList.remove('hidden');
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.add('hidden');
}

// ======================== RELATIONSHIP COUNTER ========================
function initializeCounters() {
    updateRelationshipCounter();
    updateBirthdayCountdown();

    // Update countdown every second
    setInterval(updateBirthdayCountdown, 1000);

    // Update relationship counter every day
    setInterval(updateRelationshipCounter, 86400000);
}

function updateRelationshipCounter() {
    const startDate = new Date('2022-08-25');
    const now = new Date();
    const daysTogether = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));

    const counterEl = document.getElementById('relationshipCounter');
    const counterTextEl = document.getElementById('counterText');

    // Animate counter
    animateNumber(counterEl, 0, daysTogether, 2000);
    counterTextEl.textContent = `We have been together for ${daysTogether} days ❤️`;
}

function animateNumber(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString();
    }, 16);
}

function updateBirthdayCountdown() {
    const birthdayDate = new Date('2026-03-27');
    const now = new Date();

    // Calculate next birthday
    let nextBirthday = new Date(now.getFullYear(), birthdayDate.getMonth(), birthdayDate.getDate());
    if (nextBirthday < now) {
        nextBirthday = new Date(now.getFullYear() + 1, birthdayDate.getMonth(), birthdayDate.getDate());
    }

    const diff = nextBirthday - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const countdownEl = document.getElementById('birthdayCountdown');
    countdownEl.textContent = `${String(days).padStart(2, '0')}d : ${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`;
}

// ======================== SURPRISE BUTTON & ANIMATION ========================
function initializeSurpriseButton() {
    const surpriseBtn = document.getElementById('surpriseBtn');
    const closeBtn = document.querySelector('.close-surprise');

    // Tap for surprise
    surpriseBtn.addEventListener('click', () => {
        triggerSurprise();
        playClickSound();
    });

    // Long press to reveal a hidden message
    let pressTimer;
    surpriseBtn.addEventListener('touchstart', () => {
        pressTimer = setTimeout(() => {
            document.getElementById('surpriseMessage').textContent = LONG_PRESS_MESSAGE;
            triggerSurprise();
            playClickSound();
        }, 800);
    });
    surpriseBtn.addEventListener('touchend', () => {
        clearTimeout(pressTimer);
    });

    closeBtn.addEventListener('click', () => {
        closeSurprise();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSurprise();
        }
    });
}

function triggerSurprise() {
    const overlay = document.getElementById('surpriseOverlay');
    const messageEl = document.getElementById('surpriseMessage');

    // Show overlay
    overlay.classList.remove('hidden');

    // Display message
    messageEl.textContent = SURPRISE_MESSAGE;

    // Trigger screen shake
    document.body.style.animation = 'none';
    setTimeout(() => {
        document.body.style.animation = 'screenShake 0.4s ease-in-out';
    }, 10);

    // Device vibration (if supported)
    if (navigator.vibrate) {
        navigator.vibrate([80, 40, 80]);
    }

    // Trigger heart animation
    animateHearts();

    // Add shake animation to body
    const style = document.createElement('style');
    style.textContent = `
        @keyframes screenShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            50% { transform: translateX(10px); }
            75% { transform: translateX(-5px); }
        }
    `;
    document.head.appendChild(style);
}

function closeSurprise() {
    const overlay = document.getElementById('surpriseOverlay');
    overlay.classList.add('hidden');
    document.body.style.animation = 'none';
}

// ======================== HEART ANIMATION ON CANVAS ========================
function animateHearts() {
    const canvas = document.getElementById('heartCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const hearts = [];

    // Create heart particles
    for (let i = 0; i < 50; i++) {
        hearts.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 8,
            vy: (Math.random() - 1) * 8,
            life: 2,
            size: Math.random() * 30 + 10
        });
    }

    function drawHearts() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        hearts.forEach((heart, i) => {
            if (heart.life <= 0) {
                hearts.splice(i, 1);
                return;
            }

            // Draw heart
            ctx.save();
            ctx.translate(heart.x, heart.y);
            ctx.font = `${heart.size}px Arial`;
            ctx.fillText('❤️', 0, 0);
            ctx.restore();

            // Update position
            heart.x += heart.vx;
            heart.y += heart.vy;
            heart.vy += 0.2; // Gravity
            heart.life -= 0.01;
        });

        if (hearts.length > 0) {
            requestAnimationFrame(drawHearts);
        }
    }

    drawHearts();
}

// Handle window resize for canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('heartCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ======================== BUTTON CLICK SOUNDS ========================
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('button, a, .modal-close, .close-surprise').forEach(element => {
        element.addEventListener('click', playClickSound);
    });
});

// ======================== PARALLAX EFFECT ON BACKGROUND ========================
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        const parallax = document.querySelector('.parallax-overlay');
        const x = (e.clientX / window.innerWidth) * 5;
        const y = (e.clientY / window.innerHeight) * 5;
        // Subtle parallax effect on non-mobile
        parallax.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
}

// ======================== SCROLL ANIMATIONS ========================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
});

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

console.log('❤️ Romantic Birthday Website Loaded! ❤️');
