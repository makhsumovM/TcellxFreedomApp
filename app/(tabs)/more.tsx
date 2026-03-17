import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import SettingsItem from '@/components/tcell/SettingsItem';

const USER = {
  name: 'Носех',
  phone: '+992 93 927 55 57',
  initial: 'Н',
  status: 'Активный',
};

const QUICK_ACTIONS = [
  { id: '1', label: 'Позвонить', iconName: 'call' as const, color: '#7B5EA7' },
  { id: '2', label: 'WhatsApp', iconName: 'logo-whatsapp' as const, color: '#25D366' },
  { id: '3', label: 'Telegram', iconName: 'paper-plane' as const, color: '#229ED9' },
];

const SETTINGS = [
  { id: '1', icon: 'lock-closed-outline' as const, label: 'Безопасность' },
  { id: '2', icon: 'notifications-outline' as const, label: 'Уведомления' },
  { id: '3', icon: 'language-outline' as const, label: 'Язык', value: 'Русский' },
  { id: '4', icon: 'color-palette-outline' as const, label: 'Тема', value: 'Системная' },
];

export default function MoreScreen() {
  return (
    <SafeAreaView className="flex-1 bg-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 32 }}>

        <Text className="text-white text-2xl font-bold px-4 pt-4 pb-4">Еще</Text>

        {/* Profile card */}
        <View className="mx-4 bg-card rounded-2xl p-4 flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            <View className="w-12 h-12 rounded-full bg-muted items-center justify-center mr-3">
              <Text className="text-white text-xl font-bold">{USER.initial}</Text>
            </View>
            <View>
              <Text className="text-white font-semibold text-base">{USER.name}</Text>
              <Text className="text-muted text-sm mt-0.5">{USER.phone}</Text>
            </View>
          </View>
          <View className="bg-accent rounded-full px-3 py-1">
            <Text className="text-white text-xs font-semibold">{USER.status}</Text>
          </View>
        </View>

        {/* Другие номера */}
        <View className="mx-4 mt-3 bg-card rounded-2xl p-4">
          <Text className="text-white font-bold text-base mb-3">Другие номера</Text>
          <Pressable className="flex-row items-center">
            <View className="w-9 h-9 rounded-full bg-white/10 items-center justify-center mr-3">
              <Ionicons name="add" size={20} color="#FFFFFF" />
            </View>
            <Text className="text-white text-base">Добавить аккаунт</Text>
          </Pressable>
        </View>

        {/* Quick actions */}
        <View className="mx-4 mt-3 bg-card rounded-2xl p-4">
          <View className="flex-row justify-around">
            {QUICK_ACTIONS.map((action) => (
              <Pressable key={action.id} className="items-center">
                <View
                  className="w-14 h-14 rounded-2xl items-center justify-center mb-2"
                  style={{ backgroundColor: action.color + '22' }}
                >
                  <Ionicons name={action.iconName} size={26} color={action.color} />
                </View>
                <Text className="text-white text-xs">{action.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Основные */}
        <View className="mx-4 mt-3 bg-card rounded-2xl px-4">
          <Text className="text-white font-bold text-base pt-4 pb-2">Основные</Text>
          {SETTINGS.map((item) => (
            <SettingsItem key={item.id} icon={item.icon} label={item.label} value={item.value} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
