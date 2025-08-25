// Hacker Simulator - Leaderboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add animations to leaderboard rows
    animateLeaderboardRows();
    
    // Add hover effects
    addHoverEffects();
    
    // Add keyboard navigation
    addKeyboardNavigation();
});

// Animate leaderboard rows on load
function animateLeaderboardRows() {
    const rows = document.querySelectorAll('.table-hacker tbody tr');
    
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.5s ease';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, 100 + (index * 100));
    });
}

// Add hover effects to table rows
function addHoverEffects() {
    const rows = document.querySelectorAll('.table-hacker tbody tr');
    
    rows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 20px #00ff0080';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });
}

// Add keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', function(event) {
        switch(event.key) {
            case '1':
            case 'p':
            case 'P':
                location.href = '/game';
                break;
            case '2':
            case 'h':
            case 'H':
                location.href = '/';
                break;
            case 'Escape':
                location.href = '/';
                break;
        }
    });
}

// Add click sound effects
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'BUTTON' || event.target.closest('button')) {
        playClickSound();
    }
});

function playClickSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}); 