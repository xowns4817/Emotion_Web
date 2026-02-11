package com.emotionweb.dto;
import java.util.List;
public record SaveRecommendationsRequest(List<RecommendationItem> recommendations) {
    public record RecommendationItem(Long contentId, String contentType, String title, String body, String sourceUrl, String thumbnailUrl, String reason, Integer rankOrder, String source) {}
}
