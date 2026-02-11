package com.emotionweb.repository;

import com.emotionweb.entity.ContentRecommendation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ContentRecommendationRepository extends JpaRepository<ContentRecommendation, Long> {
    List<ContentRecommendation> findBySessionIdOrderByRankOrderAsc(Long sessionId);
}
