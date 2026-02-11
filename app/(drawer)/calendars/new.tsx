import { Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import Field from '../../../src/components/Field';
import PageHeader from '../../../src/components/PageHeader';
import PrimaryButton from '../../../src/components/PrimaryButton';
import Screen from '../../../src/components/Screen';

export default function NewCalendarScreen() {
  return (
    <Screen>
      <PageHeader title="Create Calendar" subtitle="Name it, describe it, add a pin" />
      <Card className="mt-6">
        <Field label="Calendar Name" placeholder="e.g. Family Budget" />
        <Field label="Description (optional)" placeholder="Monthly goal and bills" />
        <Field label="Pin (4 digits)" placeholder="1234" />
        <View className="mt-4">
          <PrimaryButton label="Save Calendar" tone="primary" />
        </View>
      </Card>
      <View className="mt-4">
        <Text className="text-sm font-inter text-ash">
          Tip: Use a pin for private calendars shared with family or business partners.
        </Text>
      </View>
    </Screen>
  );
}
