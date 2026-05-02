import { Text, TextInputProps, View } from 'react-native';
import { Input } from './input';

type InputProps = TextInputProps & {
  label: string;
  error?: string;
};

export const FormInput = ({ label, error, ...props }: InputProps) => {
  return (
    <View className="gap-y-1">
      <Text className="text-foreground/50 text-sm tracking-widest">{label}</Text>
      <Input {...props} />
      {error && <Text className="text-destructive text-sm">{error}</Text>}
    </View>
  );
};
