import { ScrollView, View, Text, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ServiceCard from '@/components/tcell/ServiceCard';

const GRID_SERVICES = [
  { id: '1', title: 'TezNet', subtitle: 'Домашний интернет и кабельное ТВ', iconName: 'wifi-outline' as const, iconColor: '#4A90D9' },
  { id: '2', title: 'Викторины', iconName: 'help-circle-outline' as const, iconColor: '#F0A500' },
  { id: '3', title: 'Кино и ТВ', iconName: 'play-circle-outline' as const, iconColor: '#E8403A' },
  { id: '4', title: 'Образование', iconName: 'book-outline' as const, iconColor: '#6AABF7' },
  { id: '5', title: 'Развлечения', iconName: 'star-outline' as const, iconColor: '#9B7FD4' },
  { id: '6', title: 'Музыка', iconName: 'musical-notes-outline' as const, iconColor: '#E8403A' },
  { id: '7', title: 'TPASS', subtitle: 'Наш проект', iconName: 'shield-checkmark-outline' as const, iconColor: '#7B5EA7', badge: 'NEW' },
];

// Split into rows of 2
const rows: (typeof GRID_SERVICES)[] = [];
for (let i = 0; i < GRID_SERVICES.length; i += 2) {
  rows.push(GRID_SERVICES.slice(i, i + 2));
}

export default function ServicesScreen() {
  const handleTpass = () => {
    // TODO: navigate to WebView with TPASS frontend
    Alert.alert('TPASS', 'WebView будет подключён позже');
  };

  return (
    <SafeAreaView className="flex-1 bg-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        <Text className="text-white text-2xl font-bold px-4 pt-4 pb-4">Услуги</Text>

        {/* Full-width Tcell card */}
        <View className="px-4 mb-3">
          <ServiceCard
            title="Услуги Tcell"
            subtitle="Интернет, минуты и смс"
            iconName="chatbubble-ellipses-outline"
            iconColor="#9B7FD4"
            fullWidth
          />
        </View>

        {/* 2-column grid */}
        <View className="px-4 gap-3">
          {rows.map((row, rowIdx) => (
            <View key={rowIdx} className="flex-row gap-3">
              {row.map((item) => (
                <View key={item.id} className="flex-1">
                  <ServiceCard
                    title={item.title}
                    subtitle={item.subtitle}
                    iconName={item.iconName}
                    iconColor={item.iconColor}
                    badge={item.badge}
                    onPress={item.id === '7' ? handleTpass : undefined}
                  />
                </View>
              ))}
              {/* Fill empty slot if odd number in last row */}
              {row.length === 1 && <View className="flex-1" />}
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
