/* --- DATA SYSTEM MATRICES --- */
const proposalLetterString = `Dear Kanak,

From the moment you stepped into my life, you brought a magical clarity that changed everything. Your smile, your kindness, and the pure warmth of your presence have made every ordinary day feel exceptional.

This space is built completely for you—a small reflection of the immense place you hold in my world. I wanted to create something as beautiful and elegant as you are to tell you what's deep in my heart.

You make life infinitely brighter simply by being yourself.`;

const compliments = [
    "Your laugh is my absolute favorite sound in the world. 🌸",
    "You possess an elegant kindness that inspires everyone around you. ✨",
    "Life is simply more meaningful, beautiful, and complete with you here. 💖",
    "You have this rare, magical capacity to make everything brighter. 💫",
    "Of all the paths I've taken in life, the one leading to you is my masterpiece. 🌹"
];

const surprises = [
    { text: "✨ A shower of shooting stars crosses your horizon!", type: "stars" },
    { text: "🦋 Golden butterflies have been summoned around you!", type: "butterflies" },
    { text: "💥 Infinite waves of pure affection launched!", type: "hearts" }
];

/* --- CORE CONTEXT CONTROLLERS --- */
let isMusicPlaying = false;
let activeSlideIndex = 0;
const audio = document.getElementById('romanticAudio');
const heroTypingElement = document.getElementById('heroTyping');

/* --- IMMERSIVE INITIALIZATION SEQUENCE --- */
window.addEventListener('DOMContentLoaded', () => {
    initHeroTyping();
    initScrollProgressBar();
    initScrollObserver();
    initCursorSystem();
    initParticleEngine();
    initLoveMeterPipeline();
});

/* --- CORE INTERACTIVE SCROLL & CURSOR UTILITIES --- */
function initScrollProgressBar() {
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        document.getElementById('scrollProgress').style.width = scrolled + "%";
    });
}

function initCursorSystem() {
    const glow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
}

function initScrollObserver() {
    const sections = document.querySelectorAll('.scroll-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.12 });
    sections.forEach(sec => observer.observe(sec));
}

/* --- TEXT DISPLAY SYSTEMS (TYPING MOTIONS) --- */
function initHeroTyping() {
    const msg = "There is something beautiful I have wanted to tell you...";
    let idx = 0;
    function process() {
        if (idx < msg.length) {
            heroTypingElement.innerHTML += msg.charAt(idx);
            idx++;
            setTimeout(process, 50);
        }
    }
    process();
}

/* --- WAX SEALED LETTER CONTROLLER --- */
document.getElementById('waxSeal').addEventListener('click', () => {
    document.getElementById('waxSealWrapper').style.display = 'none';
    const inner = document.getElementById('letterInner');
    inner.style.display = 'block';
    
    let idx = 0;
    const target = document.getElementById('proposalLetter');
    function type() {
        if (idx < proposalLetterString.length) {
            target.innerHTML += proposalLetterString.charAt(idx);
            idx++;
            setTimeout(type, 30);
        } else {
            document.getElementById('signature').style.opacity = '1';
        }
    }
    type();
});

/* --- LUXURY BOUQUET GENERATOR PIPELINE --- */
const flowersPool = ['🌹', '🌷', '🌸', '💮', '🌺', '🌻'];
document.getElementById('giftBox').addEventListener('click', () => {
    document.getElementById('giftBoxWrapper').style.display = 'none';
    const display = document.getElementById('gardenDisplay');
    
    for (let i = 0; i < 25; i++) {
        const flowerNode = document.createElement('div');
        flowerNode.className = 'bloom-flower';
        flowerNode.innerText = flowersPool[Math.floor(Math.random() * flowersPool.length)];
        display.appendChild(flowerNode);
        
        setTimeout(() => {
            flowerNode.classList.add('visible');
        }, i * 90);
    }
    triggerConfettiCore(['#ffb7c5', '#b76e79']);
}, { once: true });

/* --- SCROLL-REVEAL AUTOMATED LOVE METER --- */
function initLoveMeterPipeline() {
    const heartSection = document.getElementById('meterHeart');
    const display = document.getElementById('meterDisplay');
    let triggered = false;

    const obs = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !triggered) {
            triggered = true;
            let current = 0;
            const interval = setInterval(() => {
                if (current < 100) {
                    current++;
                    display.innerText = current + "%";
                } else {
                    clearInterval(interval);
                    setTimeout(() => {
                        display.style.fontSize = '4.5rem';
                        display.innerHTML = "∞ Infinity% ❤️";
                        triggerConfettiCore(['#ff0055', '#ff77aa']);
                    }, 600);
                }
            }, 25);
        }
    }, { threshold: 0.5 });
    obs.observe(display);
}

/* --- CAROUSEL DISPLAY LOGIC --- */
const track = document.getElementById('carouselTrack');
const totalSlides = document.querySelectorAll('.carousel-slide').length;

document.getElementById('nextSlide').addEventListener('click', () => {
    if (activeSlideIndex < totalSlides - 1) activeSlideIndex++;
    else activeSlideIndex = 0;
    updateCarouselPosition();
});

document.getElementById('prevSlide').addEventListener('click', () => {
    if (activeSlideIndex > 0) activeSlideIndex--;
    else activeSlideIndex = totalSlides - 1;
    updateCarouselPosition();
});

function updateCarouselPosition() {
    track.style.transform = `translateX(-${activeSlideIndex * 100}%)`;
}

/* --- COMPLIMENT & SURPRISE GENERATOR MECHANICS --- */
document.getElementById('complimentBtn').addEventListener('click', () => {
    const display = document.getElementById('complimentDisplay');
    display.style.opacity = '0';
    setTimeout(() => {
        display.innerText = compliments[Math.floor(Math.random() * compliments.length)];
        display.style.opacity = '1';
    }, 200);
});

document.getElementById('surpriseBtn').addEventListener('click', () => {
    const display = document.getElementById('surpriseDisplay');
    const item = surprises[Math.floor(Math.random() * surprises.length)];
    display.innerText = item.text;
    triggerConfettiCore(['#ffd700', '#ffb7c5', '#ffffff']);
});

/* --- ENVIRONMENT ENVIRONMENT STATE CONTROLLERS (THEMES & MUSIC) --- */
document.getElementById('themeToggle').addEventListener('click', () => {
    const target = document.body;
    const isDark = target.getAttribute('data-theme') === 'dark';
    if(isDark) {
        target.removeAttribute('data-theme');
        document.getElementById('themeToggle').innerText = '☀️';
    } else {
        target.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').innerText = '🌙';
    }
});

function toggleAudioEngine() {
    if (isMusicPlaying) {
        audio.pause();
        document.getElementById('playPauseBtn').innerText = '▶';
    } else {
        audio.play().catch(e => console.log('Audio tracking enabled post guest interaction.'));
        document.getElementById('playPauseBtn').innerText = '⏸';
    }
    isMusicPlaying = !isMusicPlaying;
}
document.getElementById('playPauseBtn').addEventListener('click', toggleAudioEngine);
document.getElementById('muteToggle').addEventListener('click', () => {
    audio.muted = !audio.muted;
    document.getElementById('muteToggle').innerText = audio.muted ? '🔇' : '🔊';
});
document.getElementById('volumeSlider').addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

/* --- THE FINAL CHOICE: PLAYFUL EVASION METHOD --- */
const btnMaybe = document.getElementById('btnMaybe');
btnMaybe.addEventListener('mouseover', () => {
    const parent = btnMaybe.parentElement;
    const maxX = parent.clientWidth - btnMaybe.clientWidth;
    const maxY = parent.clientHeight - btnMaybe.clientHeight;
    
    // Displace coordinates randomly within container metrics
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * (maxY + 40) - 20;
    
    btnMaybe.style.position = 'absolute';
    btnMaybe.style.left = randomX + 'px';
    btnMaybe.style.top = randomY + 'px';
});

/* --- GRAND FINALE VIEWPORT OVERLAY ENGINE --- */
document.getElementById('btnYes').addEventListener('click', () => {
    const finale = document.getElementById('grandFinale');
    finale.classList.add('visible');
    
    // Ignite continuous presentation engines
    setInterval(() => {
        triggerConfettiCore(['#ffb7c5', '#ffd700', '#ffffff', '#e11d48']);
    }, 1000);
});

/* --- COMPREHENSIVE MATH GENERATED BACKEND PARTICLE CANVAS SYSTEM --- */
let particleEngineArray = [];
function initParticleEngine() {
    const canvas = document.getElementById('effectCanvas');
    const ctx = canvas.getContext('2d');
    
    function syncSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', syncSize);
    syncSize();

    class EnvironmentalParticle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height; // Stagger delivery across field
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 20;
            this.size = Math.random() * 3 + 1.5;
            this.speedY = Math.random() * -1.0 - 0.3;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.6 + 0.1;
            this.isHeart = Math.random() > 0.75;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            const darkActive = document.body.getAttribute('data-theme') === 'dark';
            ctx.fillStyle = darkActive ? '#e6e6fa' : '#b76e79';
            
            if (this.isHeart) {
                ctx.font = `${this.size * 3.5}px serif`;
                ctx.fillText('❤️', this.x, this.y);
            } else {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    for (let i = 0; i < 55; i++) {
        particleEngineArray.push(new EnvironmentalParticle());
    }

    function renderLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particleEngineArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(renderLoop);
    }
    renderLoop();
}

/* --- CANVAS CONFETTI WRAPPER INTEGRATION --- */
function triggerConfettiCore(colorPalette) {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.65 },
        colors: colorPalette
    });
}