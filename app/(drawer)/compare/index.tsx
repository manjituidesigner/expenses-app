import { Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import PageHeader from '../../../src/components/PageHeader';
import Screen from '../../../src/components/Screen';

const months = [
  { id: 'jan', name: 'January', value: '$28,400' },
  { id: 'feb', name: 'February', value: '$31,900' },
  { id: 'mar', name: 'March', value: '$26,100' },
  { id: 'apr', name: 'April', value: '$34,300' },
];

export default function CompareScreen() {
  return (
    <Screen>
      <PageHeader title="Compare Months" subtitle="Spot high and low expense cycles" />
      <Card className="mt-6">
        <Text className="text-lg font-interBold text-ink">Monthly Spending</Text>
        <View className="mt-4 gap-3">
          {months.map((month) => (
            <View key={month.id} className="flex-row items-center justify-between">
              <Text className="text-base font-inter text-ink">{month.name}</Text>
              <Text className="text-base font-interSemi text-ink">{month.value}</Text>
            </View>
          ))}
        </View>
      </Card>
    </Screen>
  );
}
