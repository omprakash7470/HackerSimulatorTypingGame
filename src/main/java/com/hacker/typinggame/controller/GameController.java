package com.hacker.typinggame.controller;

import com.hacker.typinggame.model.Score;
import com.hacker.typinggame.service.GameService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
public class GameController {
    
    @Autowired
    private GameService gameService;
    
    @GetMapping("/")
    public String home() {
        return "index";
    }
    
    @GetMapping("/game")
    public String game(Model model) {
        String codeSnippet = gameService.getRandomCodeSnippet();
        model.addAttribute("codeSnippet", codeSnippet);
        return "game";
    }
    
    @GetMapping("/leaderboard")
    public String leaderboard(Model model) {
        List<Score> topScores = gameService.getTopScores();
        model.addAttribute("scores", topScores);
        return "leaderboard";
    }
    
    @GetMapping("/instructions")
    public String instructions() {
        return "instructions";
    }
    
    @PostMapping("/submit-score")
    @ResponseBody
    public String submitScore(@RequestParam String playerName,
                             @RequestParam int wpm,
                             @RequestParam double accuracy,
                             @RequestParam int score) {
        try {
            gameService.saveScore(playerName, wpm, accuracy, score);
            return "success";
        } catch (Exception e) {
            return "error";
        }
    }
    
    @GetMapping("/get-snippet")
    @ResponseBody
    public String getCodeSnippet() {
        return gameService.getRandomCodeSnippet();
    }
} 