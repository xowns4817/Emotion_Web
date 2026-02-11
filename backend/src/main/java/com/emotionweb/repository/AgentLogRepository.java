package com.emotionweb.repository;

import com.emotionweb.entity.AgentLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AgentLogRepository extends JpaRepository<AgentLog, Long> {
    List<AgentLog> findBySessionIdOrderByCreatedAtAsc(Long sessionId);
}
