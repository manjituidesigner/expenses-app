import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import PageHeader from '../../../src/components/PageHeader';
import Screen from '../../../src/components/Screen';
import { calendars } from '../../../src/data/mock';

export default function CalendarsScreen() {
  return (
    <Screen>
      <PageHeader title="Calendars" subtitle="Manage multiple money spaces" />
      <Link href="/(drawer)/calendars/new" asChild>
        <Pressable className="mt-4 rounded-2xl bg-royal px-4 py-3">
          <Text className="text-center text-base font-interSemi text-white">Add New Calendar</Text>
        </Pressable>
      </Link>

      <View className="mt-6 gap-4">
        {calendars.map((calendar) => (
          <Card key={calendar.id}>
            <Text className="text-lg font-interBold text-ink">{calendar.name}</Text>
            <Text className="mt-1 text-sm font-inter text-ash">{calendar.description}</Text>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="text-xs font-inter text-ash">
                {calendar.pinEnabled ? 'Pin protected' : 'No pin'}
              </Text>
              <View className="flex-row gap-3">
                <Text className="text-sm font-interSemi text-royal">Edit</Text>
                <Text className="text-sm font-interSemi text-coral">Delete</Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
