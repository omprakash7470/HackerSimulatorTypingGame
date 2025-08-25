package com.hacker.typinggame.config;

import com.hacker.typinggame.model.Score;
import com.hacker.typinggame.repository.ScoreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private ScoreRepository scoreRepository;
    
    @Override
    public void run(String... args) throws Exception {
        // Only add sample data if the database is empty
        if (scoreRepository.count() == 0) {
            addSampleScores();
        }
    }
    
    private void addSampleScores() {
        Score[] sampleScores = {
            new Score("H4CK3R_MASTER", 85, 98.5, 84),
            new Score("CodeNinja", 72, 95.2, 68),
            new Score("TerminalPro", 68, 97.8, 66),
            new Score("ByteRunner", 91, 89.3, 81),
            new Score("SyntaxHero", 76, 94.1, 71),
            new Score("DebugMaster", 63, 99.1, 62),
            new Score("AlgorithmAce", 88, 92.7, 82),
            new Score("BinaryBoss", 79, 93.4, 74),
            new Score("CipherKing", 82, 91.8, 75),
            new Score("StackOverflow", 95, 87.6, 83)
        };
        
        scoreRepository.saveAll(Arrays.asList(sampleScores));
        System.out.println("Sample scores added to database!");
    }
} 