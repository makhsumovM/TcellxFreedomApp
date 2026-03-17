import { ScrollView, View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import SectionHeader from '@/components/tcell/SectionHeader';
import PromoWidget from '@/components/tcell/PromoWidget';
import ServiceCard from '@/components/tcell/ServiceCard';

// ─── Mock data ───────────────────────────────────────────────
const USER = { name: 'Носех', phone: '+992 93 927 55 57', initial: 'Н' };
const BALANCE = { amount: '0.03', currency: 'смн' };
const TARIFF = {
  name: 'Салом+ 130',
  renewDate: '01.04.2026',
  mb: { used: 69802, total: 102400 },
  minutes: { used: 9, total: 130 },
  sms: { used: 79, total: 100 },
};
const IFTAR = { time: '04:56:28', city: 'Душанбе' };

const PROMO_WIDGETS = [
  { id: '1', label: '+130', sublabel: 'Салом+\n130!', bgColor: '#3A6BD4' },
  { id: '2', label: 'Колесо', sublabel: 'Подарков', bgColor: '#7B5EA7' },
];
const PROMO_CARDS = [
  { id: '1', title: 'Годовые пакеты', iconName: 'planet-outline' as const },
  { id: '2', title: 'Пакеты для Вас', subtitle: 'Подключайте удобные пакеты связи', iconName: 'call-outline' as const },
];
const BARAKAT_CARDS = [
  { id: '1', title: 'Колесо подарков', iconName: 'gift-outline' as const },
  { id: '2', title: 'Конвертер трафика', iconName: 'swap-horizontal-outline' as const },
];

// ─── Progress bar ─────────────────────────────────────────────
function ProgressBar({ ratio, color = '#7B5EA7' }: { ratio: number; color?: string }) {
  const pct = Math.min(Math.max(ratio, 0), 1) * 100;
  return (
    <View className="h-1 bg-white/10 rounded-full mt-3 overflow-hidden">
      <View style={{ width: `${pct}%`, backgroundColor: color }} className="h-full rounded-full" />
    </View>
  );
}

// ─── Stat block ───────────────────────────────────────────────
function StatBlock({
  label,
  value,
  used,
  total,
  showAdd,
}: {
  label: string;
  value: string;
  used: number;
  total: number;
  showAdd?: boolean;
}) {
  return (
    <View className="flex-1 bg-white/5 rounded-xl p-3">
      <Text className="text-muted text-xs">{label}</Text>
      <Text className="text-white font-bold text-lg mt-0.5">{value}</Text>
      {showAdd ? (
        <View className="mt-3 items-start">
          <View className="w-6 h-6 rounded-full border-2 border-accent items-center justify-center">
            <Ionicons name="add" size={14} color="#7B5EA7" />
          </View>
        </View>
      ) : (
        <ProgressBar ratio={used / total} />
      )}
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────
export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-bg">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>

        {/* ── Header row ── */}
        <View className="flex-row items-center justify-between px-4 pt-4 pb-2">
          <View className="flex-row items-center gap-3">
            <View className="w-9 h-9 rounded-full bg-muted items-center justify-center">
              <Text className="text-white font-bold text-base">{USER.initial}</Text>
            </View>
            <Text className="text-white font-semibold text-base">{USER.name}</Text>
          </View>
          <Pressable>
            <Ionicons name="notifications-outline" size={24} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* ── Balance card ── */}
        <View className="mx-4 mt-2 bg-card rounded-2xl p-4">
          <Text className="text-muted text-sm">Баланс</Text>
          <View className="flex-row items-center mt-1 gap-2">
            <Text className="text-white text-2xl font-bold">
              {BALANCE.amount} {BALANCE.currency}
            </Text>
            <View className="w-6 h-6 rounded-full border border-white/40 items-center justify-center">
              <Ionicons name="add" size={14} color="#FFFFFF" />
            </View>
          </View>
          <Text className="text-muted text-sm mt-3">{USER.phone}</Text>
        </View>

        {/* ── До ифтара card ── */}
        <View className="mx-4 mt-3 bg-card rounded-2xl p-4 flex-row items-center justify-between">
          <View>
            <Text className="text-muted text-sm">До ифтара</Text>
            <Text className="text-white text-2xl font-bold mt-1">{IFTAR.time}</Text>
            <View className="flex-row items-center gap-2 mt-3">
              <View className="bg-white/10 rounded-full px-4 py-1.5">
                <Text className="text-white text-sm">{IFTAR.city}</Text>
              </View>
              <View className="w-8 h-8 bg-accent rounded-full items-center justify-center">
                <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
              </View>
            </View>
          </View>
          <Text style={{ fontSize: 64 }}>🌙</Text>
        </View>

        {/* ── Тариф card ── */}
        <View className="mx-4 mt-3 bg-card rounded-2xl p-4">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-white font-bold text-lg">{TARIFF.name}</Text>
            <Pressable>
              <Text className="text-muted text-sm">Все тарифы &gt;</Text>
            </Pressable>
          </View>
          <Text className="text-muted text-xs">Ежемесячная плата: {TARIFF.renewDate}</Text>

          <View className="flex-row gap-2 mt-3">
            <StatBlock
              label="МБ"
              value={TARIFF.mb.used.toLocaleString('ru')}
              used={TARIFF.mb.used}
              total={TARIFF.mb.total}
            />
            <StatBlock
              label="Минуты"
              value={String(TARIFF.minutes.used)}
              used={TARIFF.minutes.used}
              total={TARIFF.minutes.total}
              showAdd
            />
            <StatBlock
              label="СМС"
              value={String(TARIFF.sms.used)}
              used={TARIFF.sms.used}
              total={TARIFF.sms.total}
            />
          </View>

          <View className="flex-row gap-2 mt-3">
            <Pressable className="flex-1 bg-white/10 rounded-xl py-3 flex-row items-center justify-center gap-2">
              <Ionicons name="grid-outline" size={16} color="#FFFFFF" />
              <Text className="text-white text-sm font-medium">Мои услуги</Text>
            </Pressable>
            <Pressable className="flex-1 bg-white/10 rounded-xl py-3 flex-row items-center justify-center gap-2">
              <Ionicons name="pie-chart-outline" size={16} color="#FFFFFF" />
              <Text className="text-white text-sm font-medium">Расходы</Text>
            </Pressable>
          </View>
        </View>

        {/* ── Детализация card ── */}
        <View className="mx-4 mt-3 bg-card rounded-2xl p-4">
          <Text className="text-white font-bold text-base">Детализация</Text>
          <Text className="text-muted text-xs mt-1">Список всех входящих и исходящих звонков</Text>
          <Pressable className="mt-3 w-10 h-10 bg-accent/20 rounded-full items-center justify-center">
            <Ionicons name="call" size={18} color="#7B5EA7" />
          </Pressable>
        </View>

        {/* ── Promo widgets row ── */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mt-4"
          contentContainerStyle={{ paddingRight: 16 }}
        >
          {PROMO_WIDGETS.map((w) => (
            <PromoWidget key={w.id} label={w.label} sublabel={w.sublabel} bgColor={w.bgColor} />
          ))}
        </ScrollView>

        {/* ── Акции ── */}
        <View className="px-4 mt-4">
          <SectionHeader title="Акции" />
          <View className="flex-row gap-3">
            {PROMO_CARDS.map((c) => (
              <ServiceCard key={c.id} title={c.title} subtitle={c.subtitle} iconName={c.iconName} />
            ))}
          </View>
        </View>

        {/* ── Баннер Колесо подарков ── */}
        <Pressable className="mx-4 mt-4 bg-accent rounded-2xl p-5 flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-white font-bold text-lg">Колесо подарков</Text>
            <Text className="text-white/70 text-sm mt-1">Накапливайте баллы и получайте подарки!</Text>
          </View>
          <View className="w-16 h-16 rounded-full border-4 border-white/30 items-center justify-center">
            <View className="w-2 h-2 bg-white rounded-full" />
          </View>
        </Pressable>

        {/* ── Баракат ── */}
        <View className="px-4 mt-4">
          <SectionHeader title="Баракат" actionLabel="Подробнее" />
          <View className="flex-row gap-3">
            {BARAKAT_CARDS.map((c) => (
              <ServiceCard key={c.id} title={c.title} iconName={c.iconName} />
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
