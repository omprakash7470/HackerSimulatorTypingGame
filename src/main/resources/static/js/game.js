// Hacker Simulator - Game Logic JavaScript

class TypingGame {
    constructor() {
        this.timeLimit = 60; // 60 seconds
        this.timeLeft = this.timeLimit;
        this.isGameActive = false;
        this.startTime = null;
        this.timer = null;
        this.originalText = '';
        this.typedText = '';
        this.wpm = 0;
        this.accuracy = 0;
        this.score = 0;
        this.errors = 0;
        this.totalCharacters = 0;
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        this.timerElement = document.getElementById('timer');
        this.wpmElement = document.getElementById('wpm');
        this.accuracyElement = document.getElementById('accuracy');
        this.scoreElement = document.getElementById('score');
        this.codeTextElement = document.getElementById('codeText');
        this.typingInputElement = document.getElementById('typingInput');
        this.progressBarElement = document.getElementById('progressBar');
        
        // Get the original text from the server
        this.originalText = this.codeTextElement.textContent;
        this.totalCharacters = this.originalText.length;
    }
    
    bindEvents() {
        this.typingInputElement.addEventListener('input', (e) => this.handleTyping(e));
        this.typingInputElement.addEventListener('keydown', (e) => this.handleKeyDown(e));
        
        // Focus on input when page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.typingInputElement.focus();
            }, 1000);
        });
    }
    
    handleKeyDown(event) {
        // Start the game on first keypress
        if (!this.isGameActive && event.key.length === 1) {
            this.startGame();
        }
        
        // Prevent default behavior for certain keys
        if (event.key === 'Tab') {
            event.preventDefault();
            this.insertAtCursor('\t');
        }
    }
    
    handleTyping(event) {
        if (!this.isGameActive) return;
        
        this.typedText = event.target.value;
        this.updateProgress();
        this.calculateStats();
        this.updateDisplay();
        this.checkCompletion();
    }
    
    startGame() {
        this.isGameActive = true;
        this.startTime = Date.now();
        this.timer = setInterval(() => this.updateTimer(), 1000);
        
        // Add visual feedback
        this.typingInputElement.style.borderColor = '#00ff00';
        this.typingInputElement.style.boxShadow = '0 0 15px #00ff0080';
        
        // Play start sound
        this.playStartSound();
    }
    
    updateTimer() {
        this.timeLeft--;
        this.timerElement.textContent = this.timeLeft;
        
        // Visual feedback for time running out
        if (this.timeLeft <= 10) {
            this.timerElement.style.color = '#ff4444';
            this.timerElement.style.textShadow = '0 0 10px #ff444480';
        }
        
        if (this.timeLeft <= 0) {
            this.endGame();
        }
    }
    
    updateProgress() {
        const progress = (this.typedText.length / this.totalCharacters) * 100;
        this.progressBarElement.style.width = Math.min(progress, 100) + '%';
    }
    
    calculateStats() {
        // Calculate WPM
        const timeElapsed = (Date.now() - this.startTime) / 1000 / 60; // in minutes
        const words = this.typedText.trim().split(/\s+/).length;
        this.wpm = timeElapsed > 0 ? Math.round(words / timeElapsed) : 0;
        
        // Calculate accuracy
        let correctChars = 0;
        const minLength = Math.min(this.originalText.length, this.typedText.length);
        
        for (let i = 0; i < minLength; i++) {
            if (this.originalText[i] === this.typedText[i]) {
                correctChars++;
            }
        }
        
        this.accuracy = this.originalText.length > 0 ? 
            Math.round((correctChars / this.originalText.length) * 100) : 0;
        
        // Calculate score (WPM * accuracy / 100)
        this.score = Math.round((this.wpm * this.accuracy) / 100);
    }
    
    updateDisplay() {
        this.wpmElement.textContent = this.wpm;
        this.accuracyElement.textContent = this.accuracy + '%';
        this.scoreElement.textContent = this.score;
        
        // Highlight correct/incorrect characters in real-time
        this.highlightText();
    }
    
    highlightText() {
        let highlightedText = '';
        const minLength = Math.min(this.originalText.length, this.typedText.length);
        
        for (let i = 0; i < minLength; i++) {
            if (this.originalText[i] === this.typedText[i]) {
                highlightedText += `<span class="correct-char">${this.originalText[i]}</span>`;
            } else {
                highlightedText += `<span class="incorrect-char">${this.originalText[i]}</span>`;
            }
        }
        
        // Add remaining characters
        for (let i = minLength; i < this.originalText.length; i++) {
            highlightedText += `<span class="remaining-char">${this.originalText[i]}</span>`;
        }
        
        this.codeTextElement.innerHTML = highlightedText;
    }
    
    checkCompletion() {
        if (this.typedText.length >= this.totalCharacters) {
            // User completed the text before time ran out
            setTimeout(() => this.endGame(), 500);
        }
    }
    
    endGame() {
        this.isGameActive = false;
        clearInterval(this.timer);
        
        // Disable typing
        this.typingInputElement.disabled = true;
        this.typingInputElement.style.borderColor = '#333333';
        this.typingInputElement.style.boxShadow = 'none';
        
        // Play end sound
        this.playEndSound();
        
        // Show game over modal
        this.showGameOverModal();
    }
    
    showGameOverModal() {
        // Update modal with final stats
        document.getElementById('finalWpm').textContent = this.wpm;
        document.getElementById('finalAccuracy').textContent = this.accuracy + '%';
        document.getElementById('finalScore').textContent = this.score;
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('gameOverModal'));
        modal.show();
    }
    
    insertAtCursor(text) {
        const start = this.typingInputElement.selectionStart;
        const end = this.typingInputElement.selectionEnd;
        const currentValue = this.typingInputElement.value;
        
        this.typingInputElement.value = currentValue.substring(0, start) + text + currentValue.substring(end);
        this.typingInputElement.selectionStart = this.typingInputElement.selectionEnd = start + text.length;
        
        // Trigger input event
        this.typingInputElement.dispatchEvent(new Event('input'));
    }
    
    // Sound effects
    playStartSound() {
        this.playSound(800, 0.1, 'square');
    }
    
    playEndSound() {
        this.playSound(600, 0.15, 'sine');
        setTimeout(() => this.playSound(800, 0.1, 'sine'), 200);
    }
    
    playSound(frequency, volume, type) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
            oscillator.type = type;
            
            gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (error) {
            console.log('Audio not supported');
        }
    }
    
    reset() {
        this.timeLeft = this.timeLimit;
        this.isGameActive = false;
        this.typedText = '';
        this.wpm = 0;
        this.accuracy = 0;
        this.score = 0;
        this.errors = 0;
        
        clearInterval(this.timer);
        
        // Reset display
        this.timerElement.textContent = this.timeLeft;
        this.wpmElement.textContent = '0';
        this.accuracyElement.textContent = '0%';
        this.scoreElement.textContent = '0';
        this.progressBarElement.style.width = '0%';
        
        // Reset input
        this.typingInputElement.value = '';
        this.typingInputElement.disabled = false;
        this.typingInputElement.style.borderColor = '#00ff00';
        this.typingInputElement.style.boxShadow = '0 0 15px #00ff0080';
        
        // Reset timer color
        this.timerElement.style.color = '#00ff00';
        this.timerElement.style.textShadow = '0 0 10px #00ff0080';
        
        // Reset code display
        this.codeTextElement.textContent = this.originalText;
        
        // Focus on input
        this.typingInputElement.focus();
    }
}

// Global game instance
let game;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    game = new TypingGame();
});

// Global functions for buttons
function resetGame() {
    if (game) {
        game.reset();
    }
}

function submitScore() {
    const playerName = document.getElementById('playerName').value || 'Anonymous';
    
    const formData = new FormData();
    formData.append('playerName', playerName);
    formData.append('wpm', game.wpm);
    formData.append('accuracy', game.accuracy);
    formData.append('score', game.score);
    
    fetch('/submit-score', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(result => {
        if (result === 'success') {
            alert('Score submitted successfully!');
            location.href = '/leaderboard';
        } else {
            alert('Error submitting score. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error submitting score. Please try again.');
    });
}

function playAgain() {
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('gameOverModal'));
    modal.hide();
    
    // Get new code snippet
    fetch('/get-snippet')
        .then(response => response.text())
        .then(newSnippet => {
            game.originalText = newSnippet;
            game.totalCharacters = newSnippet.length;
            game.codeTextElement.textContent = newSnippet;
            game.reset();
        })
        .catch(error => {
            console.error('Error fetching new snippet:', error);
            game.reset();
        });
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey || event.metaKey) {
        switch(event.key) {
            case 'r':
                event.preventDefault();
                resetGame();
                break;
            case 'h':
                event.preventDefault();
                location.href = '/';
                break;
        }
    }
    
    // Escape key to go back to menu
    if (event.key === 'Escape') {
        if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
            location.href = '/';
        }
    }
});

// Add CSS for character highlighting
const style = document.createElement('style');
style.textContent = `
    .correct-char {
        color: #44ff44;
        background-color: rgba(68, 255, 68, 0.1);
    }
    
    .incorrect-char {
        color: #ff4444;
        background-color: rgba(255, 68, 68, 0.1);
        text-decoration: underline wavy #ff4444;
    }
    
    .remaining-char {
        color: #00ff00;
        opacity: 0.7;
    }
`;
document.head.appendChild(style); 