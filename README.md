# Emotion Web

사용자의 감정 상태를 설문조사로 파악하고, 멀티 에이전트(LangGraph)가 감정을 분석한 뒤 그에 맞는 콘텐츠(글귀, 영상, 사진)를 추천하는 웹 서비스.

## 아키텍처

```
[React SPA :5173] ──HTTP──▶ [Spring Boot :8080] ──HTTP──▶ [FastAPI :8000]
                                    │                          │
                                    │ DB CRUD                  │ LangGraph
                                    ▼                          ▼
                              [PostgreSQL]              [Google Gemini]
```

## 기술 스택

| 레이어 | 기술 |
|---|---|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS v4 |
| Service Layer | Spring Boot 3.4 (Gradle, JDK 21) |
| Agent | FastAPI + LangGraph + LangChain |
| LLM | Google Gemini (langchain-google-genai) |
| DB | PostgreSQL 16 (Docker) |
| Python 환경 | Miniconda |

## 프로젝트 구조

```
Emotion_Web/
├── docker-compose.yml              # PostgreSQL 컨테이너
├── frontend/                       # React + Vite
│   ├── src/
│   │   ├── App.tsx                 # 라우팅 설정
│   │   ├── api/client.ts           # API 클라이언트
│   │   ├── components/
│   │   │   ├── common/             # Layout, LoadingSpinner
│   │   │   ├── survey/             # SurveyProgress, SurveyQuestion
│   │   │   └── recommendation/     # EmotionSummary, QuoteCard, VideoCard, PhotoCard
│   │   ├── hooks/                  # useSurvey, usePolling
│   │   ├── pages/                  # HomePage, SurveyPage, ProcessingPage, ResultsPage
│   │   └── types/                  # TypeScript 타입 정의
│   ├── package.json
│   └── vite.config.ts
├── backend/                        # Spring Boot
│   ├── build.gradle.kts
│   └── src/main/
│       ├── java/com/emotionweb/
│       │   ├── controller/         # SurveyController, InternalController
│       │   ├── service/            # SurveyService, InternalService, AgentClient
│       │   ├── entity/             # JPA 엔티티 (8개) + enum (3개)
│       │   ├── repository/         # Spring Data JPA (8개)
│       │   ├── dto/                # Request/Response DTO (11개)
│       │   └── config/             # CORS, WebClient
│       └── resources/
│           ├── application.yml
│           └── data/seed-content.sql
└── agent/                          # FastAPI + LangGraph
    ├── environment.yml             # Miniconda 환경
    ├── .env                        # GEMINI_API_KEY 등
    └── app/
        ├── main.py                 # FastAPI 엔트리
        ├── config.py               # 환경변수 설정
        ├── routers/analysis.py     # POST /api/v1/analyze
        ├── schemas/models.py       # Pydantic 모델
        ├── graph/
        │   ├── state.py            # LangGraph 상태 정의
        │   ├── workflow.py         # 그래프 조립
        │   └── nodes/
        │       ├── emotion_analyzer.py   # 감정 분석 (Gemini)
        │       ├── content_fetcher.py    # DB 콘텐츠 검색
        │       └── content_ranker.py     # 콘텐츠 랭킹 (Gemini)
        └── services/
            ├── spring_client.py    # Spring Boot HTTP 클라이언트
            └── llm_service.py      # LangChain Gemini 래퍼
```

## 데이터 흐름

1. 사용자가 설문 응답 제출 → Spring Boot가 DB에 저장
2. Spring Boot가 FastAPI `/analyze` 호출 (비동기)
3. FastAPI LangGraph 워크플로우 실행:
   - `emotion_analyzer` → Gemini로 감정 분석 → Spring Boot에 결과 보고
   - `content_fetcher` → DB에서 감정 기반 콘텐츠 검색
   - `content_ranker` → Gemini로 콘텐츠 랭킹 + 추천 이유 생성 → Spring Boot에 결과 보고
4. Spring Boot가 세션 상태를 COMPLETED로 업데이트
5. Frontend가 폴링으로 결과 수신 → 표시

## 실행 방법

### 1. PostgreSQL 실행

```bash
docker-compose up -d
```

### 2. Spring Boot 실행

```bash
cd backend
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
./gradlew bootRun
```

### 3. FastAPI Agent 실행

```bash
cd agent
conda env create -f environment.yml
conda activate emotion-web
uvicorn app.main:app --reload --port 8000
```

### 4. Frontend 실행

```bash
cd frontend
npm install
npm run dev
```

브라우저에서 http://localhost:5173 접속

## 환경 변수

### Agent (`agent/.env`)

| 변수 | 설명 | 기본값 |
|---|---|---|
| `GEMINI_API_KEY` | Google Gemini API 키 | (필수) |
| `GEMINI_MODEL` | 사용할 Gemini 모델 | `gemini-2.0-flash` |
| `SPRING_BOOT_BASE_URL` | Spring Boot URL | `http://localhost:8080` |

### Spring Boot (`backend/src/main/resources/application.yml`)

| 설정 | 설명 | 기본값 |
|---|---|---|
| `spring.datasource.url` | PostgreSQL 접속 URL | `jdbc:postgresql://localhost:5432/emotion_web` |
| `app.agent.base-url` | FastAPI Agent URL | `http://localhost:8000` |
| `app.cors.allowed-origins` | CORS 허용 오리진 | `http://localhost:5173` |

## API 엔드포인트

### Frontend 대상 (Spring Boot :8080)

| Method | Endpoint | 설명 |
|---|---|---|
| `POST` | `/api/v1/survey/sessions` | 세션 생성 + 설문 문항 반환 |
| `POST` | `/api/v1/survey/sessions/{id}/answers` | 응답 제출 → 에이전트 비동기 호출 |
| `GET` | `/api/v1/survey/sessions/{id}/status` | 처리 상태 폴링 |
| `GET` | `/api/v1/survey/sessions/{id}/results` | 감정 분석 + 추천 결과 |

### Agent 내부용 (Spring Boot :8080)

| Method | Endpoint | 설명 |
|---|---|---|
| `POST` | `/api/v1/internal/agent-reports` | 에이전트 단계 완료 보고 |
| `POST` | `/api/v1/internal/sessions/{id}/emotion-result` | 감정 분석 결과 저장 |
| `POST` | `/api/v1/internal/sessions/{id}/recommendations` | 추천 결과 저장 |
| `GET` | `/api/v1/internal/content/search` | DB 콘텐츠 검색 |

### FastAPI (:8000)

| Method | Endpoint | 설명 |
|---|---|---|
| `POST` | `/api/v1/analyze` | LangGraph 워크플로우 실행 |
| `GET` | `/api/v1/health` | 헬스체크 |

## DB 스키마

| 테이블 | 역할 |
|---|---|
| `survey_session` | 익명 세션 (UUID, status, timestamps) |
| `emotion_category` | 감정 분류 (기쁨, 슬픔, 분노, 불안, 평온, 설렘) |
| `survey_question` | 설문 문항 7개 (SCALE / SINGLE_CHOICE / FREE_TEXT) |
| `survey_answer` | 세션별 응답 |
| `emotion_result` | 감정 분석 결과 (primary_emotion, scores JSON, intensity) |
| `content` | 콘텐츠 라이브러리 (QUOTE / VIDEO / PHOTO) |
| `content_recommendation` | 세션별 추천 결과 |
| `agent_log` | 에이전트 실행 로그 |

## LangGraph 워크플로우

```
[START] → [emotion_analyzer] → [content_fetcher] → [content_ranker] → [END]
```

- **emotion_analyzer**: 설문 응답을 Gemini로 분석 → 6가지 감정 점수 + 한국어 요약 생성
- **content_fetcher**: 분석된 감정으로 DB 콘텐츠 검색
- **content_ranker**: Gemini로 후보 콘텐츠를 랭킹하고 추천 이유 생성

## 시드 데이터

- 감정 카테고리 6개 (기쁨, 슬픔, 분노, 불안, 평온, 설렘)
- 설문 문항 7개
- 콘텐츠 40개 (글귀 20개, 영상 10개, 사진 10개)
