// Confetti Animation
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Confetti {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 10 + 5;
        this.speedY = Math.random() * 3 + 2;
        this.speedX = Math.random() * 2 - 1;
        this.color = this.randomColor();
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    randomColor() {
        const colors = [
            '#667eea', '#764ba2', '#f093fb', '#ff6b9d',
            '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
            this.y = -10;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

let confettiArray = [];
let isConfettiActive = false;

function createConfetti(count = 150) {
    confettiArray = [];
    for (let i = 0; i < count; i++) {
        confettiArray.push(new Confetti());
    }
}

function animateConfetti() {
    if (!isConfettiActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confettiArray.forEach(confetti => {
        confetti.update();
        confetti.draw();
    });
    
    requestAnimationFrame(animateConfetti);
}

// Celebration Button
const celebrateBtn = document.getElementById('celebrateBtn');
let celebrationTimeout;

celebrateBtn.addEventListener('click', () => {
    if (!isConfettiActive) {
        isConfettiActive = true;
        createConfetti(200);
        animateConfetti();
        
        // Play a celebration sound effect (if you want to add audio)
        playSound();
        
        // Add pulsing effect to button
        celebrateBtn.style.animation = 'pulse 0.5s ease-in-out';
        setTimeout(() => {
            celebrateBtn.style.animation = '';
        }, 500);
        
        // Stop confetti after 8 seconds
        clearTimeout(celebrationTimeout);
        celebrationTimeout = setTimeout(() => {
            isConfettiActive = false;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 8000);
    }
});

// Sound effect (visual feedback)
function playSound() {
    // Create a simple visual burst effect
    const burst = document.createElement('div');
    burst.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 5rem;
        z-index: 10000;
        pointer-events: none;
        animation: burstAnimation 1s ease-out forwards;
    `;
    burst.textContent = '🎉';
    document.body.appendChild(burst);
    
    setTimeout(() => burst.remove(), 1000);
}

// Add burst animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
    
    @keyframes burstAnimation {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.5);
        }
        50% {
            transform: translate(-50%, -50%) scale(1.5);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2);
        }
    }
`;
document.head.appendChild(style);

// Add floating hearts on scroll
window.addEventListener('scroll', () => {
    if (Math.random() > 0.95) {
        createFloatingHeart();
    }
});

function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
        position: fixed;
        left: ${Math.random() * window.innerWidth}px;
        bottom: -50px;
        font-size: 2rem;
        pointer-events: none;
        z-index: 1000;
        animation: floatUp 4s ease-out forwards;
    `;
    document.body.appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
}

const floatUpStyle = document.createElement('style');
floatUpStyle.textContent = `
    @keyframes floatUp {
        0% {
            bottom: -50px;
            opacity: 1;
        }
        100% {
            bottom: 100vh;
            opacity: 0;
            transform: translateX(${Math.random() * 200 - 100}px);
        }
    }
`;
document.head.appendChild(floatUpStyle);

// Add sparkle effect on quality cards
const qualityCards = document.querySelectorAll('.quality-card');

qualityCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        createSparkles(card);
    });
});

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                font-size: 1rem;
                pointer-events: none;
                z-index: 1000;
                animation: sparkleAnimation 1s ease-out forwards;
            `;
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 100);
    }
}

const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnimation {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Countdown Timer
function updateCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let nextBirthday = new Date(currentYear, 9, 28); // October 28 (month is 0-indexed)
    
    // If birthday has passed this year, set to next year
    if (now > nextBirthday) {
        nextBirthday = new Date(currentYear + 1, 9, 28);
    }
    
    const timeDiff = nextBirthday - now;
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = String(days).padStart(3, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
updateCountdown();
setInterval(updateCountdown, 1000);

// Console message
console.log('%c🎉 Happy Birthday Kripa! 🎉', 'font-size: 20px; color: #ff6b9d; font-weight: bold;');
console.log('%cMade with love by your best friend! 💖', 'font-size: 14px; color: #48dbfb;');
