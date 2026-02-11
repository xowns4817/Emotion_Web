import type {
  CreateSessionResponse,
  AnswerDto,
  SessionStatusResponse,
  SessionResultResponse,
} from '../types';

const BASE_URL = '/api/v1/survey/sessions';

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  if (res.status === 202 || res.headers.get('content-length') === '0') {
    return undefined as unknown as T;
  }
  return res.json();
}

export async function createSession(): Promise<CreateSessionResponse> {
  return fetchJSON<CreateSessionResponse>(BASE_URL, { method: 'POST' });
}

export async function submitAnswers(sessionId: number, answers: AnswerDto[]): Promise<void> {
  return fetchJSON(`${BASE_URL}/${sessionId}/answers`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}

export async function getSessionStatus(sessionId: number): Promise<SessionStatusResponse> {
  return fetchJSON<SessionStatusResponse>(`${BASE_URL}/${sessionId}/status`);
}

export async function getSessionResults(sessionId: number): Promise<SessionResultResponse> {
  return fetchJSON<SessionResultResponse>(`${BASE_URL}/${sessionId}/results`);
}
