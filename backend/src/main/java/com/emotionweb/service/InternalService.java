package com.emotionweb.service;

import com.emotionweb.dto.AgentReportRequest;
import com.emotionweb.dto.EmotionResultRequest;
import com.emotionweb.dto.SaveRecommendationsRequest;
import com.emotionweb.entity.*;
import com.emotionweb.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InternalService {

    private static final Logger log = LoggerFactory.getLogger(InternalService.class);

    private final SurveySessionRepository sessionRepository;
    private final EmotionResultRepository emotionResultRepository;
    private final ContentRecommendationRepository recommendationRepository;
    private final ContentRepository contentRepository;
    private final AgentLogRepository agentLogRepository;

    public InternalService(SurveySessionRepository sessionRepository,
                           EmotionResultRepository emotionResultRepository,
                           ContentRecommendationRepository recommendationRepository,
                           ContentRepository contentRepository,
                           AgentLogRepository agentLogRepository) {
        this.sessionRepository = sessionRepository;
        this.emotionResultRepository = emotionResultRepository;
        this.recommendationRepository = recommendationRepository;
        this.contentRepository = contentRepository;
        this.agentLogRepository = agentLogRepository;
    }

    @Transactional
    public void saveAgentReport(AgentReportRequest request) {
        SurveySession session = sessionRepository.findById(request.sessionId())
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + request.sessionId()));

        AgentLog agentLog = new AgentLog(session, request.step(), null, request.data(), request.status());
        agentLogRepository.save(agentLog);

        if ("FAILED".equals(request.status())) {
            session.setStatus(SessionStatus.FAILED);
            sessionRepository.save(session);
        }
    }

    @Transactional
    public void saveEmotionResult(Long sessionId, EmotionResultRequest request) {
        SurveySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));

        EmotionResult result = new EmotionResult(
                session, request.primaryEmotion(), request.emotionScores(), request.intensity(), request.summary());
        emotionResultRepository.save(result);
    }

    @Transactional
    public void saveRecommendations(Long sessionId, SaveRecommendationsRequest request) {
        SurveySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));

        for (SaveRecommendationsRequest.RecommendationItem item : request.recommendations()) {
            ContentRecommendation rec = new ContentRecommendation();
            rec.setSession(session);
            rec.setContentType(ContentType.valueOf(item.contentType()));
            rec.setTitle(item.title());
            rec.setBody(item.body());
            rec.setSourceUrl(item.sourceUrl());
            rec.setThumbnailUrl(item.thumbnailUrl());
            rec.setReason(item.reason());
            rec.setRankOrder(item.rankOrder());
            rec.setSource(item.source());

            if (item.contentId() != null) {
                contentRepository.findById(item.contentId()).ifPresent(rec::setContent);
            }

            recommendationRepository.save(rec);
        }

        session.setStatus(SessionStatus.COMPLETED);
        sessionRepository.save(session);
    }

    @Transactional(readOnly = true)
    public List<Content> searchContent(String emotion, String type) {
        if (type != null && !type.isEmpty()) {
            return contentRepository.findByTargetEmotionAndContentType(emotion, ContentType.valueOf(type));
        }
        return contentRepository.findByTargetEmotion(emotion);
    }
}
