package com.emotionweb.repository;

import com.emotionweb.entity.SurveySession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SurveySessionRepository extends JpaRepository<SurveySession, Long> {
    Optional<SurveySession> findBySessionToken(String sessionToken);
}
