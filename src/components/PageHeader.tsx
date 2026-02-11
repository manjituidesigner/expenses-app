import { ReactNode } from 'react';
import { Text, View } from 'react-native';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
};

export default function PageHeader({ title, subtitle, right }: PageHeaderProps) {
  return (
    <View className="flex-row items-start justify-between">
      <View className="flex-1 pr-3">
        <Text className="text-3xl font-interBold text-ink">{title}</Text>
        {subtitle ? <Text className="mt-1 text-base font-inter text-ash">{subtitle}</Text> : null}
      </View>
      {right ? <View className="mt-1">{right}</View> : null}
    </View>
  );
}
