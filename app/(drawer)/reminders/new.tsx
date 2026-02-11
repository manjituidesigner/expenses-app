import Card from '../../../src/components/Card';
import Field from '../../../src/components/Field';
import PageHeader from '../../../src/components/PageHeader';
import PrimaryButton from '../../../src/components/PrimaryButton';
import Screen from '../../../src/components/Screen';

export default function NewReminderScreen() {
  return (
    <Screen>
      <PageHeader title="Set Reminder" subtitle="Daily, weekly, or custom schedule" />
      <Card className="mt-6">
        <Field label="Reminder Title" placeholder="Pay office rent" />
        <Field label="Time" placeholder="7:30 PM" />
        <Field label="Cadence" placeholder="Daily / Weekly / Monthly" />
        <Field label="Party (optional)" placeholder="Select a person" />
        <PrimaryButton label="Save Reminder" tone="primary" />
      </Card>
    </Screen>
  );
}
