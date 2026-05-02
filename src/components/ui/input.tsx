import { cn } from '@/lib/utils';
import { TextInput, TextInputProps } from 'react-native';

export function Input({ className, ...props }: TextInputProps) {
  return (
    <TextInput
      className={cn(
        'placeholder:text-foreground/50 border-border text-foreground bg-input dark:bg-input/30 rounded-md border p-4 text-base',
        className
      )}
      {...props}
    />
  );
}
