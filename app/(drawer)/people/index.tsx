import { MaterialIcons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const filters = ['All', 'Financers', 'Friends', 'Colleagues', 'Banks', 'Relatives'];

const peopleCards = [
  {
    id: 'p1',
    name: 'Alex Thompson',
    tag: 'Financer',
    tagTone: 'primary',
    accent: '#5B55FF',
    status: 'You Get',
    amount: '$2,450.00',
    amountTone: '#10B981',
    first: 'Jan 12, 2024',
    last: 'Mar 05, 2024',
  },
  {
    id: 'p2',
    name: 'Sarah Jenkins',
    tag: 'Friend',
    tagTone: 'neutral',
    accent: '#EF4444',
    status: 'You Give',
    amount: '$840.50',
    amountTone: '#EF4444',
    first: 'Dec 18, 2023',
    last: 'Feb 28, 2024',
  },
  {
    id: 'p3',
    name: 'Office Coffee Fund',
    tag: 'Office',
    tagTone: 'neutral',
    accent: '#6B7280',
    status: 'Settled',
    amount: '$0.00',
    amountTone: '#121118',
    first: 'Nov 05, 2023',
    last: 'Jan 10, 2024',
    muted: true,
  },
  {
    id: 'p4',
    name: 'Global Bank Ltd.',
    tag: 'Bank',
    tagTone: 'primary',
    accent: '#5B55FF',
    status: 'You Give',
    amount: '$12,000.00',
    amountTone: '#EF4444',
    first: 'Aug 15, 2023',
    last: '15th Every Month',
  },
];

export default function PeopleScreen() {
  const router = useRouter();

  return (
    <LinearGradient colors={['#F5F3FF', '#EFF6FF']} className="flex-1">
      <SafeAreaView className="flex-1">
        <View className="bg-white/40 px-4 pb-2 pt-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Pressable
              className="h-10 w-10 items-center justify-center rounded-full bg-white/70"
              onPress={() => router.back()}
            >
              <MaterialIcons name="chevron-left" size={22} color="#121118" />
            </Pressable>
            <Text className="flex-1 text-center text-lg font-interBold text-ink">People & Debts</Text>
            <Link href="/(drawer)/people/new" asChild>
              <Pressable className="h-10 w-10 items-center justify-center rounded-full bg-white/70">
                <MaterialIcons name="person-add" size={20} color="#5B55FF" />
              </Pressable>
            </Link>
          </View>

          <View className="pb-3">
            <View className="h-11 flex-row items-center rounded-2xl bg-white/70 px-4">
              <MaterialIcons name="search" size={20} color="#686189" />
              <TextInput
                placeholder="Search people..."
                placeholderTextColor="#686189"
                className="ml-2 flex-1 text-sm font-inter text-ink"
              />
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-2">
            <View className="flex-row gap-2">
              {filters.map((filter, index) => (
                <Pressable
                  key={filter}
                  className={`rounded-full px-4 py-2 ${index === 0 ? 'bg-royal' : 'bg-white/70'}`}
                >
                  <Text
                    className={`text-xs font-interSemi ${index === 0 ? 'text-white' : 'text-ash'}`}
                  >
                    {filter}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 120 }} className="px-4">
          <View className="mt-4 gap-3">
            {peopleCards.map((person) => (
              <Pressable
                key={person.id}
                className={`rounded-2xl border border-white/40 bg-white/70 p-4 shadow-sm ${
                  person.muted ? 'opacity-75' : ''
                }`}
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3">
                    <View
                      className="h-12 w-12 items-center justify-center rounded-full border"
                      style={{ backgroundColor: `${person.accent}1A`, borderColor: `${person.accent}33` }}
                    >
                      <MaterialIcons
                        name={person.tag === 'Bank' ? 'account-balance' : 'person'}
                        size={20}
                        color={person.accent}
                      />
                    </View>
                    <View>
                      <Text className="font-interBold text-ink">{person.name}</Text>
                      <View
                        className={`mt-1 rounded-full px-2 py-0.5 ${
                          person.tagTone === 'primary' ? 'bg-royal' : 'bg-white/50'
                        }`}
                      >
                        <Text
                          className={`text-[10px] font-interBold uppercase tracking-tight ${
                            person.tagTone === 'primary' ? 'text-white' : 'text-ash'
                          }`}
                        >
                          {person.tag}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View className="items-end">
                    <Text className="text-[10px] font-interBold uppercase text-ash">{person.status}</Text>
                    <Text className="text-xl font-interBold" style={{ color: person.amountTone }}>
                      {person.amount}
                    </Text>
                  </View>
                </View>
                <View className="my-3 h-px bg-white/40" />
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-[11px] font-inter text-ash">{person.id === 'p4' ? 'Loan Taken' : 'First Borrowed'}</Text>
                    <Text className="text-[11px] font-interSemi text-ink">{person.first}</Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-[11px] font-inter text-ash">{person.id === 'p4' ? 'EMI Date' : person.status === 'Settled' ? 'Settled Date' : 'Last Payment'}</Text>
                    <Text className="text-[11px] font-interSemi text-ink">{person.last}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}
