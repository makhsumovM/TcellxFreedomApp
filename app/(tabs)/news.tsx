import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function NewsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-bg items-center justify-center">
      <Ionicons name="newspaper-outline" size={64} color="#8E8E93" />
      <Text className="text-muted text-lg mt-4">Новости — скоро</Text>
    </SafeAreaView>
  );
}
