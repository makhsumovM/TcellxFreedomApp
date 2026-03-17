import { Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  title: string;
  subtitle?: string;
  iconName: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onPress?: () => void;
  fullWidth?: boolean;
  badge?: string;
};

export default function ServiceCard({
  title,
  subtitle,
  iconName,
  iconColor = '#9B7FD4',
  onPress,
  fullWidth = false,
  badge,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`bg-card rounded-2xl p-4 ${fullWidth ? 'flex-1' : 'flex-1'} min-h-[110px] justify-between`}
    >
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-2">
          <Text className="text-white font-semibold text-base leading-5">{title}</Text>
          {subtitle && (
            <Text className="text-muted text-xs mt-1 leading-4">{subtitle}</Text>
          )}
          {badge && (
            <View className="mt-2 self-start bg-accent rounded-full px-2 py-0.5">
              <Text className="text-white text-xs font-semibold">{badge}</Text>
            </View>
          )}
        </View>
        <Ionicons name={iconName} size={36} color={iconColor} />
      </View>
    </Pressable>
  );
}
