import { Text, TextInput, View } from 'react-native';

type FieldProps = {
  label: string;
  placeholder?: string;
};

export default function Field({ label, placeholder }: FieldProps) {
  return (
    <View className="mb-4">
      <Text className="text-sm font-interSemi text-ash">{label}</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#A2A7BD"
        className="mt-2 rounded-2xl bg-mist px-4 py-3 text-base font-inter text-ink"
      />
    </View>
  );
}
