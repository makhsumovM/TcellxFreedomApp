import { View, Text, Pressable } from 'react-native';

type Props = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
};

export default function SectionHeader({ title, actionLabel, onAction }: Props) {
  return (
    <View className="flex-row items-center justify-between mb-3">
      <Text className="text-white text-xl font-bold">{title}</Text>
      {actionLabel && (
        <Pressable onPress={onAction}>
          <Text className="text-muted text-sm">{actionLabel} &gt;</Text>
        </Pressable>
      )}
    </View>
  );
}
