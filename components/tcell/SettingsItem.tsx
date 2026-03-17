import { Pressable, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
};

export default function SettingsItem({ icon, label, value, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center py-4 border-b border-white/5"
    >
      <View className="w-9 h-9 bg-white/10 rounded-xl items-center justify-center mr-4">
        <Ionicons name={icon} size={18} color="#FFFFFF" />
      </View>
      <Text className="text-white text-base flex-1">{label}</Text>
      {value && <Text className="text-muted text-sm mr-2">{value}</Text>}
      <Ionicons name="chevron-forward" size={16} color="#8E8E93" />
    </Pressable>
  );
}
