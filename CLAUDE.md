# CLAUDE.md

이 파일은 Claude Code가 이 프로젝트를 이해하고 작업하기 위한 컨텍스트를 제공합니다.

## 프로젝트 개요

Emotion Web은 감정 기반 콘텐츠 추천 웹 서비스입니다. 사용자가 7개의 설문에 응답하면 LangGraph 멀티 에이전트가 감정을 분석하고 맞춤 콘텐츠(글귀, 영상, 사진)를 추천합니다. Phase 1은 로그인 없이 익명 세션 기반 프로토타입입니다.

## 빌드 및 실행

### PostgreSQL
```bash
docker-compose up -d
```

### Spring Boot (backend)
```bash
cd backend
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
./gradlew bootRun
```
- 컴파일만: `./gradlew compileJava`
- 포트: 8080

### FastAPI Agent (agent)
```bash
cd agent
conda activate emotion-web
uvicorn app.main:app --reload --port 8000
```
- Miniconda 환경: `conda env create -f environment.yml`
- 포트: 8000

### Frontend (frontend)
```bash
cd frontend
npm install
npm run dev
```
- 빌드: `npm run build`
- 타입체크: `npx tsc -b`
- 포트: 5173

## 코드 아키텍처

### 3-tier 구조
- **Frontend** (React 19 + TypeScript + Vite + Tailwind CSS v4) → HTTP → **Spring Boot** (JDK 21, Gradle) → HTTP → **FastAPI** (LangGraph + Gemini)
- DB: PostgreSQL 16 (Docker)

### Backend 패키지 구조 (`backend/src/main/java/com/emotionweb/`)
- `controller/` - REST 컨트롤러 (SurveyController: 프론트엔드용, InternalController: 에이전트용)
- `service/` - 비즈니스 로직 (SurveyService, InternalService, AgentClient)
- `entity/` - JPA 엔티티 + enum (SessionStatus, QuestionType, ContentType)
- `repository/` - Spring Data JPA 인터페이스
- `dto/` - Java record 기반 Request/Response DTO
- `config/` - CORS(WebConfig), WebClient(WebClientConfig)

### Agent 구조 (`agent/app/`)
- `routers/analysis.py` - POST /api/v1/analyze 엔드포인트 (백그라운드 태스크로 워크플로우 실행)
- `graph/workflow.py` - LangGraph 그래프 조립 (emotion_analyzer → content_fetcher → content_ranker)
- `graph/nodes/` - 각 노드 구현 (Gemini LLM 호출, DB 콘텐츠 검색, 랭킹)
- `services/spring_client.py` - Spring Boot 내부 API 호출 (httpx)
- `services/llm_service.py` - ChatGoogleGenerativeAI 싱글턴 래퍼
- `schemas/models.py` - Pydantic 모델

### Frontend 구조 (`frontend/src/`)
- `pages/` - 4개 페이지 (Home → Survey → Processing → Results)
- `components/` - UI 컴포넌트 (common, survey, recommendation)
- `hooks/` - useSurvey (설문 상태 관리), usePolling (결과 폴링)
- `api/client.ts` - fetch 기반 API 클라이언트
- `types/index.ts` - 공유 TypeScript 타입

## 주요 데이터 흐름

1. `POST /api/v1/survey/sessions` → 세션 생성 + 설문 문항 반환
2. `POST /api/v1/survey/sessions/{id}/answers` → 응답 저장 + 상태를 ANALYZING으로 변경 + FastAPI 비동기 호출
3. FastAPI가 LangGraph 워크플로우 실행 (백그라운드):
   - emotion_analyzer: Gemini로 감정 분석 → `POST /internal/sessions/{id}/emotion-result`
   - content_fetcher: `GET /internal/content/search?emotion=...` 로 DB 검색
   - content_ranker: Gemini로 랭킹 → `POST /internal/sessions/{id}/recommendations` (세션 COMPLETED로 변경)
4. Frontend가 `GET /api/v1/survey/sessions/{id}/status` 폴링 → COMPLETED 시 결과 페이지로 이동

## 환경 변수

- `agent/.env`: `GEMINI_API_KEY`, `GEMINI_MODEL` (기본: gemini-2.0-flash), `SPRING_BOOT_BASE_URL`
- `backend/src/main/resources/application.yml`: DB 접속 정보, agent base-url, CORS 설정

## DB

- JPA `ddl-auto: update` 사용 (엔티티 기반 자동 스키마 생성)
- 시드 데이터: `backend/src/main/resources/data/seed-content.sql` (감정 카테고리 6개, 설문 7개, 콘텐츠 40개)
- `spring.sql.init.mode: always`로 앱 시작 시 시드 데이터 삽입 (ON CONFLICT DO NOTHING)

## 코드 컨벤션

- Backend: Java record DTO, JPA 엔티티는 기본 생성자 + getter/setter, Spring Data JPA 쿼리 메서드
- Agent: Python 3.12, Pydantic v2, async/await, LangGraph StateGraph
- Frontend: React 함수 컴포넌트, TanStack Query, react-router-dom v7, Tailwind CSS v4 유틸리티 클래스

## 감정 카테고리

JOY(기쁨), SADNESS(슬픔), ANGER(분노), ANXIETY(불안), CALM(평온), EXCITEMENT(설렘) - 6가지 고정
