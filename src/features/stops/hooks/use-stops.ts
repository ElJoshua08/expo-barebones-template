import { useLines } from '@/features/lines/hooks/use-lines';
import { Stop } from '@/types/types';
import { useMemo } from 'react';

export function useStops() {
  const { lines, loading } = useLines();

  const stops = useMemo(() => {
    if (!lines || loading) return [];

    const seen = new Set<string>();
    const result: Stop[] = [];

    lines.forEach((line) => {
      line.stops.forEach((stop) => {
        if (seen.has(stop.code) || stop.code === '7317') return;
        seen.add(stop.code);
        result.push(stop);
      });
    });

    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [lines, loading]);

  return {
    stops,
    loading,
  };
}
