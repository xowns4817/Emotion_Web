package com.emotionweb.dto;
import java.util.List;
public record CreateSessionResponse(Long sessionId, String sessionToken, List<QuestionDto> questions) {}
