import { useTheme } from '@/hooks/use-theme';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

type StarPickerProps = {
  value: number;
  onChange: (value: number) => void;
  size?: number;
};

export function StarPicker({ value, onChange, size = 36 }: StarPickerProps) {
  const { getThemedValue } = useTheme();

  return (
    <View className="flex-row gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <Pressable key={star} onPress={() => onChange(star)}>
          <Ionicons
            name={star <= value ? 'star' : 'star-outline'}
            size={size}
            color={getThemedValue('--accent')}
          />
        </Pressable>
      ))}
    </View>
  );
}
