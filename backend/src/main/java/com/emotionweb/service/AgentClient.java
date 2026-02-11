package com.emotionweb.service;

import com.emotionweb.dto.AnalyzeRequest;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
public class AgentClient {

    private static final Logger log = LoggerFactory.getLogger(AgentClient.class);
    private final WebClient agentWebClient;

    public AgentClient(WebClient agentWebClient) {
        this.agentWebClient = agentWebClient;
    }

    public void requestAnalysis(AnalyzeRequest request) {
        agentWebClient.post()
                .uri("/api/v1/analyze")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(Void.class)
                .doOnError(e -> log.error("Failed to call agent for session {}: {}", request.sessionId(), e.getMessage()))
                .subscribe();
    }
}
