import { DEFAULT_THEMES } from '@/constants/themes';
import { ThemePreference, useThemeStore } from '@/store/theme-store';
import { Appearance, useColorScheme } from 'react-native';

function getThemedValue(value: keyof (typeof DEFAULT_THEMES)['light'], theme: 'light' | 'dark') {
  return DEFAULT_THEMES[theme][value];
}
export function useTheme() {
  const { preference, setPreference } = useThemeStore();
  const systemTheme = useColorScheme() ?? 'light';

  const resolvedTheme = preference !== 'system' ? preference : systemTheme;

  const handleSetPreference = (pref: ThemePreference) => {
    setPreference(pref);
    if (pref === 'system') {
      Appearance.setColorScheme(null);
    } else {
      Appearance.setColorScheme(pref);
    }
  };

  return {
    preference,
    setPreference: handleSetPreference,
    isDark: resolvedTheme === 'dark',
    resolvedTheme,
    systemTheme,
    themes: DEFAULT_THEMES,
    getThemedValue: (
      value: keyof (typeof DEFAULT_THEMES)['light'],
      forceTheme?: 'light' | 'dark'
    ) => getThemedValue(value, forceTheme ? forceTheme : resolvedTheme),
  };
}
