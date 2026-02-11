import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import PageHeader from '../../../src/components/PageHeader';
import Screen from '../../../src/components/Screen';
import { reminders } from '../../../src/data/mock';

export default function RemindersScreen() {
  return (
    <Screen>
      <PageHeader title="Reminders" subtitle="Ring on time and never miss a payment" />
      <Link href="/(drawer)/reminders/new" asChild>
        <Pressable className="mt-4 rounded-2xl bg-royal px-4 py-3">
          <Text className="text-center text-base font-interSemi text-white">New Reminder</Text>
        </Pressable>
      </Link>

      <View className="mt-6 gap-4">
        {reminders.map((reminder) => (
          <Card key={reminder.id}>
            <Text className="text-lg font-interBold text-ink">{reminder.title}</Text>
            <Text className="mt-1 text-sm font-inter text-ash">
              {reminder.cadence} · {reminder.time}
            </Text>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="text-xs font-inter text-ash">Status: Enabled</Text>
              <Text className="text-sm font-interSemi text-royal">Edit</Text>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
