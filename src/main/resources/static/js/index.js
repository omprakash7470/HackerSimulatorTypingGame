// Hacker Simulator - Main Menu JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize matrix rain effect
    initMatrixRain();
    
    // Add typing effect to title
    typewriterEffect();
    
    // Add hover effects to menu items
    addMenuEffects();
});

// Matrix rain background effect
function initMatrixRain() {
    const matrixContainer = document.querySelector('.matrix-bg');
    if (!matrixContainer) return;
    
    const characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    // Create matrix rain elements
    for (let i = 0; i < 3; i++) {
        const rain = document.createElement('div');
        rain.className = 'matrix-rain';
        rain.style.left = (10 + i * 35) + '%';
        rain.style.animationDelay = (i * 3) + 's';
        
        // Add random characters
        let rainText = '';
        for (let j = 0; j < 20; j++) {
            rainText += characters.charAt(Math.floor(Math.random() * characters.length)) + '<br>';
        }
        rain.innerHTML = rainText;
        
        matrixContainer.appendChild(rain);
    }
}

// Typewriter effect for the main title
function typewriterEffect() {
    const title = document.getElementById('mainTitle');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    title.style.borderRight = '2px solid #00ff00';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
            // Add blinking cursor effect
            setInterval(() => {
                title.style.borderRight = title.style.borderRight === '2px solid #00ff00' 
                    ? '2px solid transparent' 
                    : '2px solid #00ff00';
            }, 500);
        }
    }, 100);
}

// Add interactive effects to menu items
function addMenuEffects() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach((item, index) => {
        // Add staggered animation on load
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 500 + (index * 200));
        
        // Add click sound effect (optional)
        item.addEventListener('click', function() {
            playClickSound();
        });
        
        // Add hover sound effect (optional)
        item.addEventListener('mouseenter', function() {
            playHoverSound();
        });
    });
}

// Sound effects (optional - can be disabled)
function playClickSound() {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'square';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function playHoverSound() {
    // Create a subtle hover sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.05);
}

// Add keyboard navigation
document.addEventListener('keydown', function(event) {
    switch(event.key) {
        case '1':
        case 'p':
        case 'P':
            location.href = '/game';
            break;
        case '2':
        case 'i':
        case 'I':
            location.href = '/instructions';
            break;
        case '3':
        case 'h':
        case 'H':
            location.href = '/leaderboard';
            break;
        case 'Escape':
            // Could add a confirmation dialog here
            break;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}); 