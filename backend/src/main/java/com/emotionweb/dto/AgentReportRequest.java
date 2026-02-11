package com.emotionweb.dto;
public record AgentReportRequest(Long sessionId, String step, String status, String data) {}
