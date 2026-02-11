import { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  icon?: ReactNode;
  tone?: 'primary' | 'mint' | 'coral' | 'ghost';
};

const tones = {
  primary: 'bg-royal text-white',
  mint: 'bg-mint text-ink',
  coral: 'bg-coral text-white',
  ghost: 'bg-white text-ink border border-fog',
};

export default function PrimaryButton({ label, onPress, icon, tone = 'primary' }: PrimaryButtonProps) {
  return (
    <Pressable onPress={onPress} className={`rounded-2xl px-4 py-3 ${tones[tone]}`}>
      <View className="flex-row items-center justify-center gap-2">
        {icon}
        <Text className={`text-base font-interSemi ${tone === 'ghost' ? 'text-ink' : 'text-white'}`}>
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
