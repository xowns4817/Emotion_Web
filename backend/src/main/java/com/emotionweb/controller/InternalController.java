package com.emotionweb.controller;

import com.emotionweb.dto.AgentReportRequest;
import com.emotionweb.dto.EmotionResultRequest;
import com.emotionweb.dto.SaveRecommendationsRequest;
import com.emotionweb.entity.Content;
import com.emotionweb.service.InternalService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/internal")
public class InternalController {

    private final InternalService internalService;

    public InternalController(InternalService internalService) {
        this.internalService = internalService;
    }

    @PostMapping("/agent-reports")
    public ResponseEntity<Void> reportAgentStep(@RequestBody AgentReportRequest request) {
        internalService.saveAgentReport(request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/sessions/{sessionId}/emotion-result")
    public ResponseEntity<Void> saveEmotionResult(@PathVariable Long sessionId,
                                                   @RequestBody EmotionResultRequest request) {
        internalService.saveEmotionResult(sessionId, request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/sessions/{sessionId}/recommendations")
    public ResponseEntity<Void> saveRecommendations(@PathVariable Long sessionId,
                                                     @RequestBody SaveRecommendationsRequest request) {
        internalService.saveRecommendations(sessionId, request);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/content/search")
    public ResponseEntity<List<Map<String, Object>>> searchContent(
            @RequestParam String emotion,
            @RequestParam(required = false) String type) {
        List<Content> contents = internalService.searchContent(emotion, type);
        List<Map<String, Object>> result = contents.stream()
                .map(c -> Map.<String, Object>of(
                        "id", c.getId(),
                        "contentType", c.getContentType().name(),
                        "title", c.getTitle(),
                        "body", c.getBody() != null ? c.getBody() : "",
                        "sourceUrl", c.getSourceUrl() != null ? c.getSourceUrl() : "",
                        "thumbnailUrl", c.getThumbnailUrl() != null ? c.getThumbnailUrl() : "",
                        "targetEmotions", c.getTargetEmotions(),
                        "tags", c.getTags() != null ? c.getTags() : ""
                ))
                .toList();
        return ResponseEntity.ok(result);
    }
}
