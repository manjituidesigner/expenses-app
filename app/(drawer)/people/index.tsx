import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import PageHeader from '../../../src/components/PageHeader';
import Screen from '../../../src/components/Screen';
import { people } from '../../../src/data/mock';

export default function PeopleScreen() {
  return (
    <Screen>
      <PageHeader title="People" subtitle="Track who owes you and who you owe" />
      <Link href="/(drawer)/people/new" asChild>
        <Pressable className="mt-4 rounded-2xl bg-royal px-4 py-3">
          <Text className="text-center text-base font-interSemi text-white">Add Party</Text>
        </Pressable>
      </Link>

      <View className="mt-6 gap-4">
        {people.map((person) => (
          <Card key={person.id}>
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-lg font-interBold text-ink">{person.name}</Text>
                <Text className="mt-1 text-sm font-inter text-ash">
                  {person.type} · {person.city}
                </Text>
              </View>
              <Text className="text-base font-interBold text-ink">${person.balance}</Text>
            </View>
            <View className="mt-3 flex-row items-center justify-between">
              <Text className="text-xs font-inter text-ash">Status: Active</Text>
              <Text className="text-sm font-interSemi text-royal">Send Reminder</Text>
            </View>
          </Card>
        ))}
      </View>
    </Screen>
  );
}
