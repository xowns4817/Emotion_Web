package com.emotionweb.dto;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.NotBlank;
public record AnswerDto(@NotNull Long questionId, @NotBlank String answerValue) {}
