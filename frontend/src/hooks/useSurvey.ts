import { useState, useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { createSession, submitAnswers } from '../api/client';
import type { Question, AnswerDto } from '../types';

export function useSurvey() {
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const createSessionMutation = useMutation({
    mutationFn: createSession,
    onSuccess: (data) => {
      setSessionId(data.sessionId);
      setQuestions(data.questions);
      setCurrentIndex(0);
      setAnswers({});
    },
  });

  const submitMutation = useMutation({
    mutationFn: (args: { sessionId: number; answers: AnswerDto[] }) =>
      submitAnswers(args.sessionId, args.answers),
  });

  const setAnswer = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
  }, [questions.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const submit = useCallback(() => {
    if (!sessionId) return;
    const answerList: AnswerDto[] = Object.entries(answers).map(([qId, val]) => ({
      questionId: Number(qId),
      answerValue: val,
    }));
    submitMutation.mutate({ sessionId, answers: answerList });
  }, [sessionId, answers, submitMutation]);

  const currentQuestion = questions[currentIndex] ?? null;
  const isLastQuestion = currentIndex === questions.length - 1;
  const canGoNext = currentQuestion ? !!answers[currentQuestion.id] : false;

  return {
    sessionId,
    questions,
    currentIndex,
    currentQuestion,
    answers,
    isLastQuestion,
    canGoNext,
    isCreating: createSessionMutation.isPending,
    isSubmitting: submitMutation.isPending,
    isSubmitted: submitMutation.isSuccess,
    startSurvey: createSessionMutation.mutate,
    setAnswer,
    goNext,
    goPrev,
    submit,
  };
}
