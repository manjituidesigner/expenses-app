import { Text, View } from 'react-native';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarGrid() {
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <View className="mt-4">
      <View className="flex-row justify-between">
        {days.map((day) => (
          <Text key={day} className="w-10 text-center text-xs font-interSemi text-ash">
            {day}
          </Text>
        ))}
      </View>
      <View className="mt-3 flex-row flex-wrap">
        {dates.map((date) => (
          <View key={date} className="w-10 items-center justify-center py-2">
            <View className={`h-8 w-8 items-center justify-center rounded-full ${date === 12 ? 'bg-royal' : 'bg-fog'}`}>
              <Text className={`text-xs font-interSemi ${date === 12 ? 'text-white' : 'text-ink'}`}>
                {date}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
