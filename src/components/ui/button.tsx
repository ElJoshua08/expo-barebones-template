import { GestureResponderEvent, Pressable, PressableProps } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cn } from '@/lib/utils';

type ButtonProps = {
  unstyled?: boolean;
} & PressableProps;

export const Button = ({
  children,
  onPress,
  className,
  unstyled = false,
  ...props
}: ButtonProps) => {
  function handlePress(e: GestureResponderEvent) {
    onPress?.(e);
    Haptics.performAndroidHapticsAsync(Haptics.AndroidHaptics.Confirm);
  }

  return (
    <Pressable
      onPress={handlePress}
      className={cn(
        className,
        !unstyled && 'bg-accent *:text-accent-foreground rounded-md px-4 py-2'
      )}
      {...props}>
      {children}
    </Pressable>
  );
};
