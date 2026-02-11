import { Pressable, Text, View } from 'react-native';

type PillTabsProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

export default function PillTabs({ options, value, onChange }: PillTabsProps) {
  return (
    <View className="flex-row rounded-2xl bg-fog p-1">
      {options.map((option) => {
        const active = option === value;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            className={`flex-1 rounded-2xl px-4 py-2 ${active ? 'bg-white' : ''}`}
          >
            <Text className={`text-center text-sm font-interSemi ${active ? 'text-ink' : 'text-ash'}`}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
