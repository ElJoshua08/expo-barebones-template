# AGENTS.md - Convenciones del Proyecto

## Componentes UI

### Botones y Elementos Touchable

- **SIEMPRE** usa el componente `Button` de `@/components/ui/button` con la prop `unstyled` para cualquier elemento interactivo (touchable).
- No uses `TouchableOpacity`, `Pressable`, o cualquier otro componente touchable directamente.

```tsx
// ✅ CORRECTO
import { Button } from '@/components/ui/button';

<Button unstyled onPress={handlePress}>
  <Text>Contenido</Text>
</Button>;

// ❌ INCORRECTO
import { TouchableOpacity } from 'react-native';

<TouchableOpacity onPress={handlePress}>
  <Text>Contenido</Text>
</TouchableOpacity>;
```

El componente `Button` ya incluye:

- Haptic feedback automático (Android)
- Soporte para la prop `unstyled` que remueve los estilos por defecto
- Compatibilidad con todas las props de `Pressable`

### Colores y Temas

- No uses colores arbitrarios (ej: `bg-red-500`, `text-blue-600`)
- Usa siempre los colores del tema: `bg-card`, `text-foreground`, `bg-accent`, etc.
- Para colores dinámicos de líneas, usa `useTheme().getThemedValue()` con la prop `style`

```tsx
// ✅ CORRECTO
const { getThemedValue } = useTheme();
<View style={{ backgroundColor: getThemedValue('--accent') }} />

// ❌ INCORRECTO
<View className="bg-blue-500" />
```
