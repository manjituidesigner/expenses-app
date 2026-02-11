import { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
};

export default function Screen({ children, scroll = true }: ScreenProps) {
  return (
    <LinearGradient colors={['#F4F6FF', '#EDEBFF', '#F7FBFF']} className="flex-1">
      <SafeAreaView className="flex-1">
        {scroll ? (
          <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
            <View className="px-5 pt-4">{children}</View>
          </ScrollView>
        ) : (
          <View className="flex-1 px-5 pt-4">{children}</View>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}
