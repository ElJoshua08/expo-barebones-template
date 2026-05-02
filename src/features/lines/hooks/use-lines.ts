import { mapLine } from '@/features/mapper';
import { Line, RawLine } from '@/types/types';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fetchLines } from '../api/fetch-lines';

export const lineKeys = {
  all: ['lines'] as const,
};

type UseLinesReturnType = {
  lines: Line[];
  loading: boolean;
  refetch: () => void;
  error: string | null;
};

export function useLines() {
  const [lines, setLines] = useState<Line[]>([]);
  const query = useQuery({
    queryKey: lineKeys.all,
    queryFn: fetchLines,
    staleTime: 1000 * 60 * 60 * 24, // 24h, lines shouldn't change over time but still we revalidate sometimes
    gcTime: 1000 * 60 * 60 * 24 * 7, // 7 Days cache time
  });

  useEffect(() => {
    if (query.isLoading) return;

    const mappedLines = Object.values(query.data as RawLine).map(mapLine);
    setLines(mappedLines);
  }, [query.data, query.isLoading]);

  return {
    lines,
    loading: query.isLoading,
    refetch: query.refetch,
    error: query.error ? (query.error as Error).message : null,
  } as UseLinesReturnType;
}
