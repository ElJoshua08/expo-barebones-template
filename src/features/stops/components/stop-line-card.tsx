import { useTheme } from '@/hooks/use-theme';
import { Favorite } from '@/features/favorites/store/favorites-store';
import { FavoriteButton } from '@/features/favorites/components/favorite-button';
import { Button } from '@/components/ui/button';
import { Text, View } from 'react-native';

type StopLineCardProps = {
  stopCode: string;
  lineId: string;
  lineName: string;
  destination?: string;
  estimation?: number;
  message?: string;
};

export function StopLineCard({
  stopCode,
  lineId,
  lineName,
  destination,
  estimation,
  message,
}: StopLineCardProps) {
  const { getThemedValue } = useTheme();

  const lineNum = lineId.replace('L', '');
  const lineStyle = {
    backgroundColor: getThemedValue(`--line-l${lineNum}-bg` as any),
    borderColor: getThemedValue(`--line-l${lineNum}-border` as any),
    borderWidth: 1,
  };
  const lineTextStyle = {
    color: getThemedValue(`--line-l${lineNum}-fg` as any),
  };

  const favorite: Favorite = {
    type: 'line-at-stop',
    stopCode,
    lineId,
    addedAt: Date.now(),
  };

  const formatEstimation = (mins: number) => {
    if (mins <= 0) return 'Llegando';
    if (mins < 60) return `${mins} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    return `${hours}h ${remainingMins}min`;
  };

  return (
    <Button unstyled className="border-border bg-card rounded-lg border px-5 py-4">
      <View>
        <View className="flex-row items-start justify-between">
          <View
            style={lineStyle}
            className="aspect-square items-center justify-center rounded px-3 py-1.5">
            <Text style={lineTextStyle} className="text-lg font-bold">
              {lineName}
            </Text>
          </View>
          <FavoriteButton favorite={favorite} size="md" />
        </View>
        <View className="mt-4 flex-row items-end justify-between">
          <View className="flex-row items-center gap-x-2">
            {destination && (
              <Text className="text-muted-foreground text-sm font-medium">
                Destino: {destination}
              </Text>
            )}
          </View>
          <View className="items-end">
            {estimation !== undefined ? (
              <View
                style={{ backgroundColor: `${getThemedValue('--accent')}1A` }}
                className="rounded-full px-3 py-1.5">
                <Text style={{ color: getThemedValue('--accent') }} className="text-lg font-bold">
                  {formatEstimation(estimation)}
                </Text>
              </View>
            ) : (
              <View
                style={{ backgroundColor: `${getThemedValue('--destructive')}1A` }}
                className="rounded-full px-3 py-1.5">
                <Text
                  style={{ color: getThemedValue('--destructive') }}
                  className="text-xs font-medium">
                  {message || 'No hay buses'}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </Button>
  );
}
