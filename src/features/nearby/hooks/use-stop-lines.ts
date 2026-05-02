import { useLines } from '@/features/lines/hooks/use-lines';
import { Stop } from '@/types/types';
import { useMemo } from 'react';

type LineInfo = {
  id: string;
  name: string;
};

export function useStopLines(stopCode: string) {
  const { lines, loading } = useLines();

  const lineInfos = useMemo(() => {
    if (!lines || loading) return [];

    return lines
      .filter((line) => line.stops.some((stop: Stop) => stop.code === stopCode))
      .map((line) => ({ id: line.id, name: line.name }));
  }, [lines, loading, stopCode]);

  return { lineInfos, loading };
}
