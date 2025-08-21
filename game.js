class CatGame {
    constructor() {
        this.gameContainer = document.getElementById('gameContainer');
        this.scoreElement = document.getElementById('score');
        this.startScreen = document.getElementById('startScreen');
        this.startButton = document.getElementById('startButton');
        
        this.score = 0;
        this.gameActive = false;
        this.targets = [];
        this.targetTypes = ['mouse', 'fish', 'butterfly', 'laser'];
        this.spawnRate = 2000; // milliseconds
        this.maxTargets = 5;
        
        this.sounds = {
            catch: this.createSound(800, 0.1),
            spawn: this.createSound(400, 0.05),
            miss: this.createSound(200, 0.1)
        };
        
        this.init();
    }
    
    init() {
        this.startButton.addEventListener('click', () => this.startGame());
        this.gameContainer.addEventListener('click', (e) => this.handleMiss(e));
        this.gameContainer.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleMiss(e.touches[0]);
        });
    }
    
    createSound(frequency, duration) {
        return () => {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration);
        };
    }
    
    startGame() {
        this.startScreen.style.display = 'none';
        this.gameActive = true;
        this.score = 0;
        this.updateScore();
        this.spawnTarget();
        this.gameLoop();
    }
    
    gameLoop() {
        if (!this.gameActive) return;
        
        // Spawn new targets
        if (this.targets.length < this.maxTargets && Math.random() < 0.3) {
            this.spawnTarget();
        }
        
        // Increase difficulty over time
        if (this.score > 0 && this.score % 10 === 0) {
            this.spawnRate = Math.max(800, this.spawnRate - 50);
            this.maxTargets = Math.min(8, this.maxTargets + 1);
        }
        
        setTimeout(() => this.gameLoop(), this.spawnRate);
    }
    
    spawnTarget() {
        const targetType = this.targetTypes[Math.floor(Math.random() * this.targetTypes.length)];
        const target = document.createElement('div');
        target.className = `target ${targetType}`;
        
        // Random position
        const x = Math.random() * (window.innerWidth - 100);
        const y = Math.random() * (window.innerHeight - 100);
        target.style.left = x + 'px';
        target.style.top = y + 'px';
        
        // Add click/touch handlers
        target.addEventListener('click', (e) => this.catchTarget(e, target));
        target.addEventListener('touchstart', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.catchTarget(e, target);
        });
        
        this.gameContainer.appendChild(target);
        this.targets.push(target);
        
        // Play spawn sound
        this.sounds.spawn();
        
        // Move target randomly
        this.moveTarget(target);
        
        // Remove target after some time
        setTimeout(() => {
            if (target.parentNode) {
                this.removeTarget(target);
            }
        }, 5000 + Math.random() * 3000);
    }
    
    moveTarget(target) {
        if (!target.parentNode) return;
        
        const moveInterval = setInterval(() => {
            if (!target.parentNode) {
                clearInterval(moveInterval);
                return;
            }
            
            const currentX = parseInt(target.style.left);
            const currentY = parseInt(target.style.top);
            
            const newX = Math.max(0, Math.min(window.innerWidth - 100, 
                currentX + (Math.random() - 0.5) * 100));
            const newY = Math.max(0, Math.min(window.innerHeight - 100, 
                currentY + (Math.random() - 0.5) * 100));
            
            target.style.left = newX + 'px';
            target.style.top = newY + 'px';
        }, 1000 + Math.random() * 2000);
        
        // Store interval reference to clean up later
        target.moveInterval = moveInterval;
    }
    
    catchTarget(event, target) {
        event.stopPropagation();
        
        // Create explosion effect
        this.createExplosion(target.offsetLeft + 25, target.offsetTop + 25);
        
        // Play catch sound
        this.sounds.catch();
        
        // Update score
        this.score += this.getTargetPoints(target.className);
        this.updateScore();
        
        // Remove target
        this.removeTarget(target);
        
        // Add screen shake effect
        this.shakeScreen();
    }
    
    getTargetPoints(className) {
        if (className.includes('laser')) return 5;
        if (className.includes('butterfly')) return 3;
        if (className.includes('fish')) return 2;
        return 1; // mouse
    }
    
    createExplosion(x, y) {
        const explosion = document.createElement('div');
        explosion.className = 'explosion';
        explosion.style.left = (x - 50) + 'px';
        explosion.style.top = (y - 50) + 'px';
        
        this.gameContainer.appendChild(explosion);
        
        setTimeout(() => {
            if (explosion.parentNode) {
                explosion.parentNode.removeChild(explosion);
            }
        }, 600);
    }
    
    shakeScreen() {
        document.body.style.animation = 'none';
        document.body.offsetHeight; // Trigger reflow
        document.body.style.animation = 'shake 0.3s ease-in-out';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 300);
    }
    
    removeTarget(target) {
        const index = this.targets.indexOf(target);
        if (index > -1) {
            this.targets.splice(index, 1);
        }
        
        if (target.moveInterval) {
            clearInterval(target.moveInterval);
        }
        
        if (target.parentNode) {
            target.parentNode.removeChild(target);
        }
    }
    
    handleMiss(event) {
        if (event.target === this.gameContainer) {
            this.sounds.miss();
            // Create small ripple effect at touch point
            this.createRipple(event.clientX || event.pageX, event.clientY || event.pageY);
        }
    }
    
    createRipple(x, y) {
        const ripple = document.createElement('div');
        ripple.style.position = 'absolute';
        ripple.style.left = (x - 25) + 'px';
        ripple.style.top = (y - 25) + 'px';
        ripple.style.width = '50px';
        ripple.style.height = '50px';
        ripple.style.borderRadius = '50%';
        ripple.style.border = '2px solid rgba(255,255,255,0.6)';
        ripple.style.animation = 'ripple 0.6s ease-out forwards';
        ripple.style.pointerEvents = 'none';
        
        this.gameContainer.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    updateScore() {
        this.scoreElement.textContent = `Score: ${this.score}`;
    }
}

// Add additional CSS animations
const additionalStyles = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes ripple {
        0% { transform: scale(1); opacity: 0.6; }
        100% { transform: scale(3); opacity: 0; }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Initialize game when page loads
window.addEventListener('load', () => {
    new CatGame();
});

// Prevent scrolling and zooming on touch devices
document.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
document.addEventListener('gesturestart', (e) => e.preventDefault());
document.addEventListener('gesturechange', (e) => e.preventDefault());
document.addEventListener('gestureend', (e) => e.preventDefault());