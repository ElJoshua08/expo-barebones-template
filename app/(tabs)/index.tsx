import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function RootScreen() {
  const insets = useSafeAreaInsets();
  const [count, setCount] = useState(0);

  return (
    <View
      className="bg-background flex-1 items-center justify-center"
      style={{ paddingBottom: insets.bottom }}>
      <Text className="text-foreground mb-8 text-7xl font-bold">{count}</Text>
      <Button onPress={() => setCount((c) => c + 1)} className="px-8 py-4">
        <Text className="text-background text-base font-semibold">Press me</Text>
      </Button>
    </View>
  );
}
