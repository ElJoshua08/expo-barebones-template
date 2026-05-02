# AGENTS.md — Project Conventions

## Project Structure

The project follows a feature-based architecture. All application logic lives under `src/`.

```
app/                        # Expo Router routes only — no logic here
  (tabs)/                   # Tab group
  [feature]/                # Dynamic and nested routes
src/
  components/               # Shared, non-feature-specific components
  constants/                # App-wide constants (themes, config, etc.)
  features/                 # Feature modules (see below)
  hooks/                    # Shared hooks (useTheme, etc.)
  lib/                      # Utilities and helpers (url-builder, utils)
  store/                    # Global state
  types/                    # Shared TypeScript types
```

### Feature Modules

Each feature lives under `src/features/[feature]/` and is self-contained:

```
src/features/[feature]/
  api/        # Fetch functions and API calls
  components/ # Components scoped to this feature
  hooks/      # Hooks scoped to this feature
  utils/      # Utilities scoped to this feature
```

Do not import from another feature's internals. If something is needed across features, move
it to `src/components`, `src/hooks`, or `src/lib`.

---

## UI Components

### Buttons and Touchable Elements

Always use the `Button` component from `@/components/ui/button` for any interactive element.
Never use `TouchableOpacity`, `Pressable`, or any other touchable primitive directly.

Use the `unstyled` prop whenever the element is not explicitly a button in the UI — cards,
icons, list rows, image thumbnails, or anything that does not visually look like a button.
Reserve the styled `Button` (without `unstyled`) for explicit call-to-action buttons.

The `Button` component provides:

- Automatic haptic feedback on Android
- The `unstyled` prop to strip all default styles
- Full compatibility with all `Pressable` props

```tsx
// Correct — explicit CTA button
<Button onPress={handleSubmit}>
  <Text>Submit</Text>
</Button>

// Correct — card or non-button interactive element
<Button unstyled onPress={handlePress}>
  <Text>Content</Text>
</Button>

// Incorrect
import { TouchableOpacity } from 'react-native';

<TouchableOpacity onPress={handlePress}>
  <Text>Content</Text>
</TouchableOpacity>
```

### Colors and Theming

Never use arbitrary color values (e.g. `bg-red-500`, `text-blue-600`). Always use semantic
theme tokens: `bg-card`, `text-foreground`, `bg-accent`, etc.

For dynamic colors that cannot be expressed as a Tailwind class (e.g. border or SVG fill
colors), use `useTheme().getThemedValue()` via the `style` prop.

```tsx
// Correct
const { getThemedValue } = useTheme();

<View style={{ backgroundColor: getThemedValue('--accent') }} />

// Incorrect
<View className="bg-blue-500" />
```

Always prefer `className` over `style`. Only use `style` when a value cannot be expressed
as a Tailwind class (dynamic values, SVG props, etc.).

### useTheme

The `useTheme` hook (from `@/hooks/use-theme`) exposes:

- `getThemedValue(token)` — resolves a CSS variable token to its current theme value
- `isDark` — boolean indicating whether the active theme is dark
- `setPreference(preference)` — sets the color scheme; accepts `'light'`, `'dark'`, or `'system'`

---

## Navigation

Always use `router.push` from `expo-router` for navigation. Do not use the `Link` component
unless there is a specific reason to render a native anchor element.

```tsx
import { router } from 'expo-router';

router.push('/stops/123');
```

---

## Data Fetching

React Query is configured globally. All data fetching must go through React Query hooks.
Fetch functions live in `src/features/[feature]/api/` and are called exclusively from hooks.
Never call fetch functions directly from components.

```tsx
// Correct — fetch function in api/
export async function fetchStopEstimation(stopCode: string): Promise<StopEstimation> { ... }

// Correct — hook in hooks/
export function useStopEstimation(stopCode: string) {
  return useQuery({ queryKey: ['stop', stopCode], queryFn: () => fetchStopEstimation(stopCode) });
}

// Correct — component consumes the hook
const { data } = useStopEstimation(stopCode);

// Incorrect — fetch called directly in component
const data = await fetchStopEstimation(stopCode);
```

---

## Forms

Use `react-hook-form` for all forms. All input fields must use the `FormInput` component
from `@/components/ui/form-input`. Do not use raw `TextInput` or any other input primitive.

```tsx
const { control, handleSubmit } = useForm<FormValues>();

<FormInput control={control} name="email" label="Email" />;
```

---

## TypeScript

All code must be fully typed. Follow these rules:

- Never use `any`. Use `unknown` and narrow the type if needed.
- Prefer `type` for object shapes and union types. Use `interface` only when extending.
- All shared types live in `src/types/`. Feature-specific types stay inside the feature folder.
- API responses must have an explicit return type defined before writing the fetch function.
