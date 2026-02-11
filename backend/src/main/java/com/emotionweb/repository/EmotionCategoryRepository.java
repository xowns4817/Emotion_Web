package com.emotionweb.repository;

import com.emotionweb.entity.EmotionCategory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmotionCategoryRepository extends JpaRepository<EmotionCategory, Long> {
    Optional<EmotionCategory> findByName(String name);
}
