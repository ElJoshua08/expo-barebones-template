import { useTheme } from '@/hooks/use-theme';

export function useLineStyle(lineId: string) {
  const { getThemedValue } = useTheme();
  const lineNum = lineId.replace('L', '');

  const lineStyle = {
    backgroundColor: getThemedValue(`--line-l${lineNum}-bg` as any),
    borderColor: getThemedValue(`--line-l${lineNum}-border` as any),
    borderWidth: 1,
  };

  const lineTextStyle = {
    color: getThemedValue(`--line-l${lineNum}-fg` as any),
  };

  return { lineStyle, lineTextStyle, lineNum };
}
