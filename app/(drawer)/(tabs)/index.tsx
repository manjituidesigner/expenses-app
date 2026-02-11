import { MaterialIcons } from '@expo/vector-icons';
import { Link, useNavigation, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { DrawerActions } from '@react-navigation/native';
import Card from '../../../src/components/Card';
import Screen from '../../../src/components/Screen';
import { formatDateKey, useExpenseDates } from '../../../src/state/expenseStore';

export default function HomeScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { dates } = useExpenseDates();
  const year = 2023;
  const month = 10;
  const activeDateKey = formatDateKey(year, month, 5);

  const handleDatePress = (day: number) => {
    const dateKey = formatDateKey(year, month, day);
    router.push({ pathname: '/(drawer)/(tabs)/expense', params: { date: dateKey } });
  };

  return (
    <Screen>
      <View className="flex-row items-center justify-between">
        <Pressable
          className="h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"
          onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
        >
          <MaterialIcons name="menu" size={22} color="#0E1022" />
        </Pressable>
        <View className="items-center">
          <Text className="text-lg font-interBold text-ink">October 2023</Text>
          <Text className="text-[10px] font-interBold uppercase tracking-widest text-royal">Dashboard</Text>
        </View>
        <Link href="/(drawer)/reports" asChild>
          <Pressable className="h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
            <MaterialIcons name="bar-chart" size={22} color="#0E1022" />
          </Pressable>
        </Link>
      </View>

      <Card className="mt-5">
        <View className="flex-row items-center justify-between">
          <Pressable className="h-8 w-8 items-center justify-center rounded-full bg-fog">
            <MaterialIcons name="chevron-left" size={18} color="#0E1022" />
          </Pressable>
          <Text className="text-sm font-interSemi text-ink">Select Date</Text>
          <Pressable className="h-8 w-8 items-center justify-center rounded-full bg-fog">
            <MaterialIcons name="chevron-right" size={18} color="#0E1022" />
          </Pressable>
        </View>
        <View className="mt-3 flex-row justify-between">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
            <Text key={`${day}-${index}`} className="w-9 text-center text-[11px] font-interBold text-ash">
              {day}
            </Text>
          ))}
        </View>
        <View className="mt-2 flex-row flex-wrap">
          {[30, 31, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((day) => {
            const isMuted = day === 30 || day === 31;
            const dateKey = formatDateKey(year, month, day);
            const saved = dates.has(dateKey);
            const active = dateKey === activeDateKey;
            const bgClass = saved ? 'bg-[#22C55E]' : active ? 'bg-royal' : 'bg-transparent';
            const textClass = saved || active ? 'text-white' : isMuted ? 'text-ash' : 'text-ink';
            return (
              <Pressable key={dateKey} className="w-9 items-center justify-center py-1.5" onPress={() => handleDatePress(day)}>
                <View className={`h-9 w-9 items-center justify-center rounded-2xl ${bgClass}`}>
                  <Text className={`text-xs font-interSemi ${textClass}`}>{day}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </Card>

      <View className="mt-4 flex-row gap-3">
        <View className="flex-1 rounded-3xl bg-royal p-4 shadow-sm">
          <MaterialIcons name="payments" size={22} color="white" />
          <View className="mt-6">
            <Text className="text-[10px] font-interBold uppercase tracking-widest text-white/70">
              Total Expense
            </Text>
            <Text className="mt-1 text-xl font-interBold text-white">$2,840.00</Text>
          </View>
        </View>
        <View className="flex-1 rounded-3xl bg-white p-4 shadow-sm">
          <MaterialIcons name="account-balance-wallet" size={22} color="#5B55FF" />
          <View className="mt-6">
            <Text className="text-[10px] font-interBold uppercase tracking-widest text-ash">
              Monthly Budget
            </Text>
            <Text className="mt-1 text-xl font-interBold text-ink">$4,500.00</Text>
          </View>
        </View>
      </View>

      <View className="mt-5 flex-row items-center justify-between">
        <Text className="text-base font-interBold text-ink">Financial Status</Text>
        <View className="rounded-full bg-fog px-2 py-1">
          <Text className="text-[10px] font-interBold uppercase text-ash">Real-time</Text>
        </View>
      </View>

      <View className="mt-4 flex-row gap-3">
        <View className="flex-1 rounded-2xl border border-fog bg-white p-4">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-[#FFECD4]">
            <MaterialIcons name="today" size={18} color="#F97316" />
          </View>
          <Text className="mt-4 text-lg font-interBold text-ink">$45.00</Text>
          <Text className="text-xs font-inter text-ash">Today's Expense</Text>
        </View>
        <View className="flex-1 rounded-2xl border border-fog bg-white p-4">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-[#E1F6EA]">
            <MaterialIcons name="check-circle" size={18} color="#22C55E" />
          </View>
          <Text className="mt-4 text-lg font-interBold text-ink">$1,660.00</Text>
          <Text className="text-xs font-inter text-ash">Remaining</Text>
        </View>
      </View>

      <View className="mt-3 flex-row gap-3">
        <View className="flex-1 rounded-2xl border border-fog bg-white p-4">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-[#FBE3E3]">
            <MaterialIcons name="arrow-upward" size={18} color="#EF4444" />
          </View>
          <Text className="mt-4 text-lg font-interBold text-ink">$250.00</Text>
          <Text className="text-xs font-inter text-ash">Borrowed</Text>
        </View>
        <View className="flex-1 rounded-2xl border border-fog bg-white p-4">
          <View className="h-8 w-8 items-center justify-center rounded-xl bg-[#DCEBFF]">
            <MaterialIcons name="arrow-downward" size={18} color="#3B82F6" />
          </View>
          <Text className="mt-4 text-lg font-interBold text-ink">$120.00</Text>
          <Text className="text-xs font-inter text-ash">To Receive</Text>
        </View>
      </View>

      <View className="mt-5 flex-row items-center justify-between">
        <Text className="text-base font-interBold text-ink">Recent Debts</Text>
        <Pressable>
          <Text className="text-xs font-interBold text-royal">See All</Text>
        </Pressable>
      </View>
      <Card className="mt-3">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-fog">
              <Text className="text-sm font-interBold text-ink">JD</Text>
            </View>
            <View>
              <Text className="text-sm font-interBold text-ink">John Doe</Text>
              <Text className="text-[10px] font-inter text-ash">Borrowed for Coffee</Text>
            </View>
          </View>
          <Text className="text-sm font-interBold text-coral">-$12.00</Text>
        </View>
      </Card>
    </Screen>
  );
}
