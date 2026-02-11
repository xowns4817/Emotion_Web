package com.emotionweb.dto;
import java.util.List;
public record SessionResultResponse(Long sessionId, String status, EmotionResultDto emotionResult, List<RecommendationDto> recommendations) {}
