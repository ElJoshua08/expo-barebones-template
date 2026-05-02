import { Input } from '@/components/ui/input';
import { TextInputProps } from 'react-native';

export const SearchStop = ({ value, onChangeText }: TextInputProps) => {
  return <Input value={value} onChangeText={onChangeText} placeholder="Buscar parada..." />;
};
