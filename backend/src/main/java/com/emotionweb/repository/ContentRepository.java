package com.emotionweb.repository;

import com.emotionweb.entity.Content;
import com.emotionweb.entity.ContentType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ContentRepository extends JpaRepository<Content, Long> {

    @Query("SELECT c FROM Content c WHERE c.targetEmotions LIKE %:emotion%")
    List<Content> findByTargetEmotion(@Param("emotion") String emotion);

    @Query("SELECT c FROM Content c WHERE c.targetEmotions LIKE %:emotion% AND c.contentType = :type")
    List<Content> findByTargetEmotionAndContentType(@Param("emotion") String emotion, @Param("type") ContentType type);

    List<Content> findByContentType(ContentType contentType);
}
