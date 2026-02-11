package com.emotionweb.dto;
import java.util.List;
public record AnalyzeRequest(Long sessionId, List<AnswerPayload> answers) {
    public record AnswerPayload(Long questionId, String questionText, String questionType, String answerValue) {}
}
