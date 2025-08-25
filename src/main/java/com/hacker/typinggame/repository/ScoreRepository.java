package com.hacker.typinggame.repository;

import com.hacker.typinggame.model.Score;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScoreRepository extends JpaRepository<Score, Long> {
    
    @Query("SELECT s FROM Score s ORDER BY s.score DESC, s.wpm DESC, s.accuracy DESC")
    List<Score> findTopScores();
    
    default List<Score> findTop10Scores() {
        return findTopScores().stream().limit(10).toList();
    }
} 