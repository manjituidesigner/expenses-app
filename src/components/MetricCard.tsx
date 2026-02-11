import { Text, View } from 'react-native';

type MetricCardProps = {
  label: string;
  value: string;
  accent?: string;
};

export default function MetricCard({ label, value, accent = '#5B55FF' }: MetricCardProps) {
  return (
    <View className="flex-1 rounded-3xl bg-white/90 p-4 shadow-sm">
      <Text className="text-sm font-inter text-ash">{label}</Text>
      <Text className="mt-2 text-2xl font-interBold" style={{ color: accent }}>
        {value}
      </Text>
    </View>
  );
}
