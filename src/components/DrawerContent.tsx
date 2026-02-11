import { MaterialIcons } from '@expo/vector-icons';
import { DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { Image, Pressable, Text, View } from 'react-native';

export default function DrawerContent({ navigation }: DrawerContentComponentProps) {
  return (
    <View className="flex-1 bg-white">
      <DrawerContentScrollView contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="px-6 pt-10">
          <View className="flex-row items-start justify-between">
            <View className="flex-row items-center gap-4">
              <View className="h-14 w-14 rounded-full border-2 border-[#5B55FF]/20 p-0.5">
                <Image
                  source={{
                    uri:
                      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=facearea&w=200&h=200',
                  }}
                  className="h-full w-full rounded-full"
                />
                <View className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-white bg-green-500" />
              </View>
              <View>
                <Text className="text-xl font-interBold text-ink">Alex Johnson</Text>
                <View className="mt-1 flex-row items-center gap-1">
                  <MaterialIcons name="verified" size={14} color="#5B55FF" />
                  <Text className="text-xs font-interBold uppercase tracking-wider text-royal">Pro Member</Text>
                </View>
              </View>
            </View>
            <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={() => navigation.closeDrawer()}>
              <MaterialIcons name="close" size={20} color="#121118" />
            </Pressable>
          </View>

          <View className="mt-6 flex-row items-center justify-between rounded-2xl border border-[#5B55FF]/10 bg-[#5B55FF]/5 p-4">
            <View>
              <Text className="text-[10px] font-interBold uppercase tracking-widest text-ash">Total Credit</Text>
              <Text className="text-lg font-interBold text-ink">$2,450.00</Text>
            </View>
            <View className="h-8 w-px bg-[#5B55FF]/20" />
            <View className="items-end">
              <Text className="text-[10px] font-interBold uppercase tracking-widest text-ash">To Pay</Text>
              <Text className="text-lg font-interBold text-coral">$120.50</Text>
            </View>
          </View>
        </View>

        <View className="px-6 py-5">
          <Text className="mb-4 px-1 text-xs font-interBold uppercase tracking-widest text-ash">Overview</Text>
          <View className="flex-row flex-wrap gap-3">
            <Pressable className="w-[48%] rounded-2xl border border-[#DDDCE7] bg-white p-4">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#5B55FF]/10">
                <MaterialIcons name="calendar-today" size={18} color="#5B55FF" />
              </View>
              <Text className="mt-3 text-2xl font-interBold text-ink">3</Text>
              <Text className="text-sm font-inter text-ash">Calendars</Text>
            </Pressable>
            <Pressable className="w-[48%] rounded-2xl border border-[#DDDCE7] bg-white p-4">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFEDD5]">
                <MaterialIcons name="group" size={18} color="#F97316" />
              </View>
              <Text className="mt-3 text-2xl font-interBold text-ink">12</Text>
              <Text className="text-sm font-inter text-ash">People</Text>
            </Pressable>
            <Pressable className="w-full flex-row items-center gap-4 rounded-2xl border border-[#DDDCE7] bg-white p-4">
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#FEE2E2]">
                <MaterialIcons name="notifications-active" size={20} color="#EF4444" />
              </View>
              <View className="flex-1">
                <Text className="text-xl font-interBold text-ink">5 Active</Text>
                <Text className="text-sm font-inter text-ash">Reminders pending</Text>
              </View>
              <MaterialIcons name="chevron-right" size={20} color="#D1D5DB" />
            </Pressable>
          </View>

          <Text className="mb-2 mt-6 px-1 text-xs font-interBold uppercase tracking-widest text-ash">Management</Text>
          <View className="gap-1">
            <Pressable className="flex-row items-center gap-4 rounded-2xl px-2 py-3">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-fog">
                <MaterialIcons name="analytics" size={18} color="#6B7280" />
              </View>
              <Text className="flex-1 font-interSemi text-ink">Compare Expenses</Text>
              <MaterialIcons name="chevron-right" size={20} color="#D1D5DB" />
            </Pressable>
            <Pressable className="flex-row items-center gap-4 rounded-2xl px-2 py-3">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-fog">
                <MaterialIcons name="settings" size={18} color="#6B7280" />
              </View>
              <Text className="flex-1 font-interSemi text-ink">Settings</Text>
              <MaterialIcons name="chevron-right" size={20} color="#D1D5DB" />
            </Pressable>
          </View>
        </View>
      </DrawerContentScrollView>

      <View className="border-t border-fog px-6 py-5">
        <View className="flex-row items-center justify-between">
          <Pressable className="flex-row items-center gap-3">
            <MaterialIcons name="logout" size={18} color="#EF4444" />
            <Text className="font-interSemi text-coral">Sign Out</Text>
          </Pressable>
          <Text className="text-xs font-inter text-ash">v4.10.0</Text>
        </View>
      </View>
    </View>
  );
}
