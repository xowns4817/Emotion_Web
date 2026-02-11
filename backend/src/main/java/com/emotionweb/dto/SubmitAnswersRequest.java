package com.emotionweb.dto;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
public record SubmitAnswersRequest(@NotEmpty List<AnswerDto> answers) {}
