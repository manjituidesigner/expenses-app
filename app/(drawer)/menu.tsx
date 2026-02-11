import { MaterialIcons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Card from '../../src/components/Card';
import PageHeader from '../../src/components/PageHeader';
import Screen from '../../src/components/Screen';

const menuCards = [
  { id: 'cal', title: 'Calendars', subtitle: '3 calendars', icon: 'calendar-month', href: '/(drawer)/calendars' },
  { id: 'people', title: 'People', subtitle: '12 in list', icon: 'groups', href: '/(drawer)/people' },
  { id: 'rem', title: 'Reminders', subtitle: '5 active', icon: 'alarm', href: '/(drawer)/reminders' },
];

export default function MenuScreen() {
  return (
    <Screen>
      <PageHeader title="Quick Menu" subtitle="Jump into lists and settings" />
      <View className="mt-6 gap-4">
        {menuCards.map((card) => (
          <Link key={card.id} href={card.href as never} asChild>
            <Pressable>
              <Card className="flex-row items-center justify-between">
                <View>
                  <Text className="text-lg font-interBold text-ink">{card.title}</Text>
                  <Text className="mt-1 text-sm font-inter text-ash">{card.subtitle}</Text>
                </View>
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-fog">
                  <MaterialIcons name={card.icon as never} size={22} color="#5B55FF" />
                </View>
              </Card>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
