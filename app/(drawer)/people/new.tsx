import { Text, View } from 'react-native';
import Card from '../../../src/components/Card';
import Field from '../../../src/components/Field';
import PageHeader from '../../../src/components/PageHeader';
import PrimaryButton from '../../../src/components/PrimaryButton';
import Screen from '../../../src/components/Screen';

export default function NewPersonScreen() {
  return (
    <Screen>
      <PageHeader title="Add Party" subtitle="Create a contact or invite to join" />
      <Card className="mt-6">
        <Field label="Party Name" placeholder="e.g. Riya Patel" />
        <Field label="Mobile Number" placeholder="+91 9xxxx" />
        <Field label="City" placeholder="Surat" />
        <Field label="Type" placeholder="Friends, Bank, Financer" />
        <View className="mt-4 gap-3">
          <PrimaryButton label="Save Party" tone="primary" />
          <PrimaryButton label="Invite to Join" tone="mint" />
        </View>
      </Card>
      <View className="mt-4">
        <Text className="text-sm font-inter text-ash">
          Invite sends a link with a reference code so both parties stay linked.
        </Text>
      </View>
    </Screen>
  );
}
