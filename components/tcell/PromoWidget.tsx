import { Pressable, Text, View } from 'react-native';

type Props = {
  label: string;
  sublabel: string;
  bgColor: string;
  onPress?: () => void;
};

export default function PromoWidget({ label, sublabel, bgColor, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{ backgroundColor: bgColor }}
      className="w-24 h-24 rounded-2xl p-2 mr-3 justify-between"
    >
      <Text className="text-white font-bold text-lg leading-5">{label}</Text>
      <Text className="text-white text-xs opacity-80">{sublabel}</Text>
    </Pressable>
  );
}
