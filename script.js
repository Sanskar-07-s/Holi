/* 
    Interactive Holi Website Logic
    Features: Canvas Color Splashes, Floating Particles
*/

const canvas = document.getElementById('holiCanvas');
const ctx = canvas.getContext('2d');

// Array for colors
const colors = ['#FF3366', '#FFCC00', '#00CCFF', '#33FF66', '#9933FF', '#FF9933', '#FF00FF'];

// Particle State
let particles = [];
let splashParticles = [];

// Handle Resize
window.addEventListener('resize', initCanvas);

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
initCanvas();

// Particle Classes
class Particle {
    constructor(x, y, radius, color, velocity) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.color = color;
        this.velocity = velocity;
        this.alpha = 1;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.draw();
        this.x += this.velocity.x;
        this.y += this.velocity.y;

        // Slow drift
        if (this.alpha > 0.01) this.alpha -= 0.002;
    }
}

class SplashParticle extends Particle {
    update() {
        this.draw();
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.velocity.y += 0.05; // Gravity
        this.alpha -= 0.01;
    }
}

// Create floating particles
function createFloatingParticles() {
    if (particles.length < 50) {
        const radius = Math.random() * 3 + 1;
        const x = Math.random() * canvas.width;
        const y = canvas.height + radius;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const velocity = {
            x: (Math.random() - 0.5) * 1,
            y: (Math.random() * -1) - 0.5
        };
        particles.push(new Particle(x, y, radius, color, velocity));
    }
}

// Create splash effect on click
function createSplash(x, y) {
    const splashCount = 30;
    const color = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < splashCount; i++) {
        const radius = Math.random() * 5 + 2;
        const velocity = {
            x: (Math.random() - 0.5) * (Math.random() * 10),
            y: (Math.random() - 0.5) * (Math.random() * 10)
        };
        splashParticles.push(new SplashParticle(x, y, radius, color, velocity));
    }
}

// Interaction
window.addEventListener('mousedown', (event) => {
    createSplash(event.clientX, event.clientY);
});

window.addEventListener('touchstart', (event) => {
    createSplash(event.touches[0].clientX, event.touches[0].clientY);
});

// Animation Loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    createFloatingParticles();

    // Update Floating Particles
    particles.forEach((particle, index) => {
        if (particle.alpha <= 0 || particle.y < -10) {
            particles.splice(index, 1);
        } else {
            particle.update();
        }
    });

    // Update Splash Particles
    splashParticles.forEach((particle, index) => {
        if (particle.alpha <= 0) {
            splashParticles.splice(index, 1);
        } else {
            particle.update();
        }
    });
}
animate();

console.log("Holi festivities initialized! 🌈");
