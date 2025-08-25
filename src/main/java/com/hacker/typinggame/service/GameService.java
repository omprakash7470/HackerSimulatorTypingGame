package com.hacker.typinggame.service;

import com.hacker.typinggame.model.Score;
import com.hacker.typinggame.repository.ScoreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Random;

@Service
public class GameService {
    
    @Autowired
    private ScoreRepository scoreRepository;
    
    private final List<String> codeSnippets = Arrays.asList(
        "public class HackerGame { private int score; public void updateScore() { this.score++; } }",
        "function decryptData(data) { return data.split('').reverse().join(''); }",
        "SELECT * FROM users WHERE username = 'admin' AND password = 'hash';",
        "if (authenticated && authorized) { grantAccess(); } else { denyAccess(); }",
        "const API_KEY = process.env.SECRET_KEY; const endpoint = '/api/v1/data';",
        "try { await connectDatabase(); } catch (error) { console.error(error); }",
        "for (let i = 0; i < array.length; i++) { if (array[i] === target) return i; }",
        "class SecurityManager { constructor() { this.encryptionKey = generateKey(); } }",
        "def calculate_hash(input): return hashlib.sha256(input.encode()).hexdigest()",
        "while (connection.isAlive()) { processPacket(connection.read()); }",
        "const firewall = new Firewall(); firewall.addRule('block', '192.168.1.100');",
        "public static void main(String[] args) { System.out.println(\"Access granted\"); }",
        "function validateInput(input) { return /^[a-zA-Z0-9]+$/.test(input); }",
        "UPDATE security_log SET timestamp = NOW() WHERE user_id = ?;",
        "if (password.length >= 8 && hasSpecialChar(password)) { allowLogin(); }"
    );
    
    private final Random random = new Random();
    
    public String getRandomCodeSnippet() {
        return codeSnippets.get(random.nextInt(codeSnippets.size()));
    }
    
    public int calculateWPM(String typedText, long timeInSeconds) {
        if (timeInSeconds == 0) return 0;
        int words = typedText.trim().split("\\s+").length;
        return (int) Math.round((words * 60.0) / timeInSeconds);
    }
    
    public double calculateAccuracy(String originalText, String typedText) {
        if (originalText.isEmpty()) return 0.0;
        
        int correctChars = 0;
        int minLength = Math.min(originalText.length(), typedText.length());
        
        for (int i = 0; i < minLength; i++) {
            if (originalText.charAt(i) == typedText.charAt(i)) {
                correctChars++;
            }
        }
        
        return (double) correctChars / originalText.length() * 100;
    }
    
    public int calculateScore(int wpm, double accuracy) {
        return (int) Math.round((wpm * accuracy) / 100);
    }
    
    public Score saveScore(String playerName, int wpm, double accuracy, int score) {
        Score newScore = new Score(playerName, wpm, accuracy, score);
        return scoreRepository.save(newScore);
    }
    
    public List<Score> getTopScores() {
        return scoreRepository.findTop10Scores();
    }
    
    public List<String> getAllCodeSnippets() {
        return codeSnippets;
    }
} 