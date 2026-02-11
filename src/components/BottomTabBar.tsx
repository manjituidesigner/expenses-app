import { MaterialIcons } from '@expo/vector-icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
  { name: 'index', label: 'Home', icon: 'home' },
  { name: 'events', label: 'Events', icon: 'calendar-today' },
  { name: 'expense', label: 'Add', icon: 'add' },
  { name: 'p2p', label: 'P2P', icon: 'group' },
  { name: 'profile', label: 'Profile', icon: 'person' },
] as const;

export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{ paddingBottom: Math.max(insets.bottom, 16) }}
      className="border-t border-fog bg-white/95 px-6 pt-3"
    >
      <View className="flex-row items-end justify-between">
        {tabs.map((tab, index) => {
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: state.routes[index].key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(state.routes[index].name);
            }
          };

          if (tab.name === 'expense') {
            return (
              <View key={tab.name} className="relative -top-6">
                <Pressable
                  onPress={onPress}
                  className="h-16 w-16 items-center justify-center rounded-full bg-royal shadow-lg"
                >
                  <MaterialIcons name="add" size={28} color="#FFFFFF" />
                </Pressable>
              </View>
            );
          }

          return (
            <Pressable key={tab.name} onPress={onPress} className="items-center">
              <MaterialIcons name={tab.icon} size={22} color={isFocused ? '#5B55FF' : '#A0A6C0'} />
              <Text
                className={`mt-1 text-[10px] font-interBold uppercase ${
                  isFocused ? 'text-royal' : 'text-ash'
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
