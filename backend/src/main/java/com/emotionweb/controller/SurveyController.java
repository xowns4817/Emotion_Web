package com.emotionweb.controller;

import com.emotionweb.dto.CreateSessionResponse;
import com.emotionweb.dto.SessionResultResponse;
import com.emotionweb.dto.SessionStatusResponse;
import com.emotionweb.dto.SubmitAnswersRequest;
import com.emotionweb.service.SurveyService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/survey/sessions")
public class SurveyController {

    private final SurveyService surveyService;

    public SurveyController(SurveyService surveyService) {
        this.surveyService = surveyService;
    }

    @PostMapping
    public ResponseEntity<CreateSessionResponse> createSession() {
        return ResponseEntity.ok(surveyService.createSession());
    }

    @PostMapping("/{sessionId}/answers")
    public ResponseEntity<Void> submitAnswers(@PathVariable Long sessionId,
                                              @Valid @RequestBody SubmitAnswersRequest request) {
        surveyService.submitAnswers(sessionId, request);
        return ResponseEntity.accepted().build();
    }

    @GetMapping("/{sessionId}/status")
    public ResponseEntity<SessionStatusResponse> getStatus(@PathVariable Long sessionId) {
        return ResponseEntity.ok(surveyService.getSessionStatus(sessionId));
    }

    @GetMapping("/{sessionId}/results")
    public ResponseEntity<SessionResultResponse> getResults(@PathVariable Long sessionId) {
        return ResponseEntity.ok(surveyService.getSessionResults(sessionId));
    }
}
