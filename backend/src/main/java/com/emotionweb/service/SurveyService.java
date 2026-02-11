package com.emotionweb.service;

import com.emotionweb.dto.*;
import com.emotionweb.entity.*;
import com.emotionweb.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class SurveyService {

    private final SurveySessionRepository sessionRepository;
    private final SurveyQuestionRepository questionRepository;
    private final SurveyAnswerRepository answerRepository;
    private final EmotionResultRepository emotionResultRepository;
    private final ContentRecommendationRepository recommendationRepository;
    private final AgentClient agentClient;

    public SurveyService(SurveySessionRepository sessionRepository,
                         SurveyQuestionRepository questionRepository,
                         SurveyAnswerRepository answerRepository,
                         EmotionResultRepository emotionResultRepository,
                         ContentRecommendationRepository recommendationRepository,
                         AgentClient agentClient) {
        this.sessionRepository = sessionRepository;
        this.questionRepository = questionRepository;
        this.answerRepository = answerRepository;
        this.emotionResultRepository = emotionResultRepository;
        this.recommendationRepository = recommendationRepository;
        this.agentClient = agentClient;
    }

    @Transactional
    public CreateSessionResponse createSession() {
        SurveySession session = new SurveySession();
        session = sessionRepository.save(session);

        List<QuestionDto> questions = questionRepository.findAllByOrderByOrderIndexAsc()
                .stream()
                .map(q -> new QuestionDto(q.getId(), q.getQuestionText(), q.getQuestionType().name(), q.getOrderIndex(), q.getOptions()))
                .toList();

        return new CreateSessionResponse(session.getId(), session.getSessionToken(), questions);
    }

    @Transactional
    public void submitAnswers(Long sessionId, SubmitAnswersRequest request) {
        SurveySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));

        for (AnswerDto answerDto : request.answers()) {
            SurveyQuestion question = questionRepository.findById(answerDto.questionId())
                    .orElseThrow(() -> new IllegalArgumentException("Question not found: " + answerDto.questionId()));

            SurveyAnswer answer = new SurveyAnswer(session, question, answerDto.answerValue());
            answerRepository.save(answer);
        }

        session.setStatus(SessionStatus.ANALYZING);
        sessionRepository.save(session);

        List<AnalyzeRequest.AnswerPayload> answerPayloads = request.answers().stream()
                .map(a -> {
                    SurveyQuestion q = questionRepository.findById(a.questionId()).orElseThrow();
                    return new AnalyzeRequest.AnswerPayload(
                            a.questionId(), q.getQuestionText(), q.getQuestionType().name(), a.answerValue());
                })
                .toList();

        agentClient.requestAnalysis(new AnalyzeRequest(sessionId, answerPayloads));
    }

    @Transactional(readOnly = true)
    public SessionStatusResponse getSessionStatus(Long sessionId) {
        SurveySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));
        return new SessionStatusResponse(session.getId(), session.getStatus().name(), null);
    }

    @Transactional(readOnly = true)
    public SessionResultResponse getSessionResults(Long sessionId) {
        SurveySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new IllegalArgumentException("Session not found: " + sessionId));

        EmotionResultDto emotionResultDto = emotionResultRepository.findBySessionId(sessionId)
                .map(r -> new EmotionResultDto(r.getPrimaryEmotion(), r.getEmotionScores(), r.getIntensity(), r.getSummary()))
                .orElse(null);

        List<RecommendationDto> recommendations = recommendationRepository.findBySessionIdOrderByRankOrderAsc(sessionId)
                .stream()
                .map(r -> new RecommendationDto(r.getId(), r.getContentType().name(), r.getTitle(), r.getBody(),
                        r.getSourceUrl(), r.getThumbnailUrl(), r.getReason(), r.getRankOrder(), r.getSource()))
                .toList();

        return new SessionResultResponse(session.getId(), session.getStatus().name(), emotionResultDto, recommendations);
    }
}
