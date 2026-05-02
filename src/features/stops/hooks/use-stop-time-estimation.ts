import { useQuery } from '@tanstack/react-query';
import { fetchStopTimeEstimation } from '../api/fetch-stop-time-estimation';

export const stopKeys = {
  all: ['stops'] as const,
  estimation: (stopCode: string) => [...stopKeys.all, 'estimation', stopCode] as const,
};

type LineEstimation = {
  estimation?: number;
  message?: string;
};

type UseStopEstimationReturnType = {
  estimation?: number;
  hasEstimation: boolean;
  message?: string;
  linesEstimations?: Record<string, LineEstimation>;
};

export function useStopTimeEstimation(stopCode: string): UseStopEstimationReturnType {
  const query = useQuery({
    queryKey: stopKeys.estimation(stopCode),
    queryFn: () => fetchStopTimeEstimation(stopCode),
    staleTime: 0,
    refetchInterval: 10_000,
    refetchIntervalInBackground: false,
    enabled: !!stopCode,
  });

  const rawData = query.data;

  if (typeof rawData === 'number') {
    return {
      estimation: rawData,
      hasEstimation: true,
      message: undefined,
      linesEstimations: undefined,
    };
  }

  if (rawData && typeof rawData === 'object') {
    const linesEstimations: Record<string, LineEstimation> = {};
    for (const lineId of Object.keys(rawData)) {
      const lineData = rawData[lineId];
      if (typeof lineData === 'object') {
        linesEstimations[lineId] = {
          estimation: lineData.estimation,
          message: lineData.message,
        };
      }
    }

    const firstLineId = Object.keys(rawData)[0];
    const firstLineData = rawData[firstLineId];

    if (firstLineData?.message) {
      return {
        estimation: undefined,
        hasEstimation: false,
        message: firstLineData.message,
        linesEstimations,
      };
    }

    return {
      estimation: firstLineData?.estimation,
      hasEstimation: true,
      message: undefined,
      linesEstimations,
    };
  }

  return {
    estimation: undefined,
    hasEstimation: false,
    message: 'No hay buses',
    linesEstimations: undefined,
  };
}
