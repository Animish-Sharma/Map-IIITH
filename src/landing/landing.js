// ===================================
// DISCO LANDING PAGE - JavaScript
// ===================================

// Music Toggle Functionality
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let isMusicPlaying = false;

if (musicToggle && bgMusic) {
    musicToggle.addEventListener('click', () => {
        if (isMusicPlaying) {
            bgMusic.pause();
            musicToggle.textContent = '🔇';
            musicToggle.classList.add('muted');
            isMusicPlaying = false;
        } else {
            bgMusic.play().catch(err => {
                console.log('Audio playback failed:', err);
            });
            musicToggle.textContent = '🔊';
            musicToggle.classList.remove('muted');
            isMusicPlaying = true;
        }
    });

    // Auto-play attempt (some browsers block this)
    document.addEventListener('click', () => {
        if (!isMusicPlaying) {
            bgMusic.play().catch(err => {
                console.log('Auto-play prevented by browser');
            });
            musicToggle.textContent = '🔊';
            musicToggle.classList.remove('muted');
            isMusicPlaying = true;
        }
    }, { once: true });
}

// Navigation Functions
function goToGame() {
    // Smooth transition effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

function goToNav() {
    // Smooth transition effect
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        window.location.href = 'navigation.html';
    }, 500);
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === '1') {
        goToGame();
    } else if (e.key === '2') {
        goToNav();
    } else if (e.key === 'm' || e.key === 'M') {
        musicToggle.click();
    }
});

// Card interaction enhancements
const cards = document.querySelectorAll('.option-card');

cards.forEach(card => {
    // Mouse move effect for 3D tilt
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Parallax effect for background
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX / window.innerWidth;
    mouseY = e.clientY / window.innerHeight;
});

function animateBackground() {
    const beams = document.querySelectorAll('.light-beam');
    beams.forEach((beam, index) => {
        const speed = (index + 1) * 0.5;
        beam.style.transform = `translate(${mouseX * speed}%, ${mouseY * speed}%)`;
    });

    requestAnimationFrame(animateBackground);
}

animateBackground();

// Add particle effect on click
document.addEventListener('click', (e) => {
    createParticles(e.clientX, e.clientY);
});

function createParticles(x, y) {
    const colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff6ec7'];
    const particleCount = 8;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.borderRadius = '50%';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.boxShadow = `0 0 10px ${particle.style.backgroundColor}`;

        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 2 + Math.random() * 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        animateParticle(particle, x, y, vx, vy);
    }
}

function animateParticle(particle, startX, startY, vx, vy) {
    let posX = startX;
    let posY = startY;
    let opacity = 1;
    let frame = 0;

    function update() {
        frame++;
        posX += vx;
        posY += vy;
        opacity -= 0.02;

        particle.style.left = posX + 'px';
        particle.style.top = posY + 'px';
        particle.style.opacity = opacity;

        if (opacity > 0 && frame < 100) {
            requestAnimationFrame(update);
        } else {
            particle.remove();
        }
    }

    update();
}

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// Initialize
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

console.log('🎮 Welcome to IIITH Disco Experience!');
console.log('Keyboard shortcuts:');
console.log('  1 - Go to Game');
console.log('  2 - Go to Navigation');
console.log('  M - Toggle Music');
