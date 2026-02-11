package com.emotionweb.repository;

import com.emotionweb.entity.EmotionResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmotionResultRepository extends JpaRepository<EmotionResult, Long> {
    Optional<EmotionResult> findBySessionId(Long sessionId);
}
