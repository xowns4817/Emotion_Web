package com.emotionweb.dto;
public record RecommendationDto(Long id, String contentType, String title, String body, String sourceUrl, String thumbnailUrl, String reason, Integer rankOrder, String source) {}
