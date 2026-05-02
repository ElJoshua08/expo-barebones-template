import { useTheme } from '@/hooks/use-theme';
import { VariableContextProvider } from 'nativewind';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, themes } = useTheme();

  return (
    <VariableContextProvider value={themes[resolvedTheme]}>{children}</VariableContextProvider>
  );
}
