import { useQuery } from '@tanstack/react-query';
import { getSessionStatus, getSessionResults } from '../api/client';

export function useSessionPolling(sessionId: number | null) {
  const statusQuery = useQuery({
    queryKey: ['session-status', sessionId],
    queryFn: () => getSessionStatus(sessionId!),
    enabled: !!sessionId,
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      if (status === 'COMPLETED' || status === 'FAILED') return false;
      return 2000;
    },
  });

  const resultsQuery = useQuery({
    queryKey: ['session-results', sessionId],
    queryFn: () => getSessionResults(sessionId!),
    enabled: statusQuery.data?.status === 'COMPLETED',
  });

  return {
    status: statusQuery.data?.status ?? null,
    results: resultsQuery.data ?? null,
    isLoading: statusQuery.isLoading,
  };
}
