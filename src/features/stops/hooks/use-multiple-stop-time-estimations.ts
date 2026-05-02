import { useQueries } from '@tanstack/react-query';
import { fetchStopTimeEstimation } from '../api/fetch-stop-time-estimation';
import { stopKeys } from './use-stop-time-estimation';

type ProcessedEstimation =
  | { type: 'estimation'; value: number }
  | { type: 'message'; message: string };

// Para el home: carga estimaciones de todas las favoritas en paralelo
export function useMultipleStopEstimations(stopCodes: string[]) {
  return useQueries({
    queries: stopCodes.map((code) => ({
      queryKey: stopKeys.estimation(code),
      queryFn: async () => {
        const data = await fetchStopTimeEstimation(code);
        if (typeof data === 'number') {
          return { type: 'estimation', value: data } as ProcessedEstimation;
        } else {
          const lineId = Object.keys(data)[0];
          const message = data[lineId]?.message || 'No hay buses';
          return { type: 'message', message } as ProcessedEstimation;
        }
      },
      staleTime: 0,
      refetchInterval: 20_000,
      refetchIntervalInBackground: false,
      enabled: !!code,
    })),
  });
}
