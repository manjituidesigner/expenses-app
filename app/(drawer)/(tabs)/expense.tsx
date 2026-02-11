import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Screen from '../../../src/components/Screen';
import { todayKey, useExpenseDates } from '../../../src/state/expenseStore';

export default function ExpenseScreen() {
  const [tab, setTab] = useState<'BUY' | 'LENDEN'>('BUY');
  const [lendenType, setLendenType] = useState<'GAVE' | 'TOOK'>('GAVE');
  const { date } = useLocalSearchParams<{ date?: string }>();
  const router = useRouter();
  const { addDate } = useExpenseDates();
  const activeDate = typeof date === 'string' ? date : todayKey();
  const handleSave = () => {
    addDate(activeDate);
    router.back();
  };

  return (
    <Screen>
      <View className="flex-row items-center justify-between border-b border-fog bg-white/90 px-1 pb-3 pt-2">
        <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={22} color="#121118" />
        </Pressable>
        <Text className="text-lg font-interBold text-ink">Add Expense</Text>
        <Pressable className="h-10 w-10 items-center justify-center rounded-full" onPress={() => router.back()}>
          <MaterialIcons name="close" size={22} color="#121118" />
        </Pressable>
      </View>

      <View className="bg-white/80 px-1 pt-2">
        <View className="flex-row border-b border-[#DDDCE7]">
          <Pressable
            onPress={() => setTab('BUY')}
            className={`flex-1 items-center border-b-4 pb-3 pt-3 ${
              tab === 'BUY' ? 'border-royal' : 'border-transparent'
            }`}
          >
            <Text
              className={`text-sm font-interBold tracking-wider ${
                tab === 'BUY' ? 'text-royal' : 'text-ash'
              }`}
            >
              BUY
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setTab('LENDEN')}
            className={`flex-1 items-center border-b-4 pb-3 pt-3 ${
              tab === 'LENDEN' ? 'border-royal' : 'border-transparent'
            }`}
          >
            <Text
              className={`text-sm font-interBold tracking-wider ${
                tab === 'LENDEN' ? 'text-royal' : 'text-ash'
              }`}
            >
              LENDEN
            </Text>
          </Pressable>
        </View>
      </View>

      {tab === 'BUY' ? (
        <>
          <View className="pb-56">
            <View className="mt-4 gap-4">
              <View>
                <Text className="ml-1 text-sm font-interSemi text-ink">Payee Name</Text>
                <TextInput
                  defaultValue="Whole Foods Market"
                  placeholder="Who did you pay?"
                  placeholderTextColor="#8A8AA6"
                  className="mt-2 h-14 rounded-2xl border border-[#DDDCE7] bg-white px-4 text-base font-inter text-ink"
                />
              </View>

              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="ml-1 text-sm font-interSemi text-ink">Category</Text>
                  <View className="relative mt-2 h-14 rounded-2xl border border-[#DDDCE7] bg-white px-4">
                    <Text className="pt-4 text-base font-inter text-ink">Groceries</Text>
                    <MaterialIcons
                      name="expand-more"
                      size={20}
                      color="#9AA0B6"
                      style={{ position: 'absolute', right: 14, top: 16 }}
                    />
                  </View>
                </View>
                <View className="flex-1">
                  <Text className="ml-1 text-sm font-interSemi text-ink">Sub-category</Text>
                  <View className="relative mt-2 h-14 rounded-2xl border border-[#DDDCE7] bg-white px-4">
                    <Text className="pt-4 text-base font-inter text-ink">Daily Essentials</Text>
                    <MaterialIcons
                      name="expand-more"
                      size={20}
                      color="#9AA0B6"
                      style={{ position: 'absolute', right: 14, top: 16 }}
                    />
                  </View>
                </View>
              </View>
            </View>

            <View className="mt-5 rounded-3xl bg-white/90 px-4 py-5">
              <View className="flex-row items-center justify-between">
                <Text className="text-base font-interBold text-ink">Item Details</Text>
                <View className="rounded-full bg-fog px-2 py-1">
                  <Text className="text-xs font-interSemi text-ash">2 Items Added</Text>
                </View>
              </View>

              <View className="mt-4 gap-4">
                <View className="flex-row items-end gap-3">
                  <View className="flex-[6]">
                    <Text className="ml-1 text-[10px] font-interBold uppercase tracking-widest text-ash">Item Name</Text>
                    <TextInput
                      defaultValue="Organic Avocados"
                      className="mt-2 h-12 rounded-xl bg-fog px-3 text-sm font-inter text-ink"
                    />
                  </View>
                  <View className="flex-[2]">
                    <Text className="ml-1 text-[10px] font-interBold uppercase tracking-widest text-ash">Qty</Text>
                    <TextInput
                      defaultValue="3"
                      className="mt-2 h-12 rounded-xl bg-fog px-2 text-center text-sm font-inter text-ink"
                    />
                  </View>
                  <View className="flex-[3]">
                    <Text className="ml-1 text-[10px] font-interBold uppercase tracking-widest text-ash">Price</Text>
                    <TextInput
                      defaultValue="4.50"
                      className="mt-2 h-12 rounded-xl bg-fog px-3 text-sm font-inter text-ink"
                    />
                  </View>
                  <Pressable className="mb-2 h-10 w-10 items-center justify-center">
                    <MaterialIcons name="delete" size={20} color="#9AA0B6" />
                  </Pressable>
                </View>

                <View className="flex-row items-end gap-3">
                  <View className="flex-[6]">
                    <TextInput
                      defaultValue="Almond Milk"
                      className="h-12 rounded-xl bg-fog px-3 text-sm font-inter text-ink"
                    />
                  </View>
                  <View className="flex-[2]">
                    <TextInput
                      defaultValue="1"
                      className="h-12 rounded-xl bg-fog px-2 text-center text-sm font-inter text-ink"
                    />
                  </View>
                  <View className="flex-[3]">
                    <TextInput
                      defaultValue="6.99"
                      className="h-12 rounded-xl bg-fog px-3 text-sm font-inter text-ink"
                    />
                  </View>
                  <Pressable className="mb-2 h-10 w-10 items-center justify-center">
                    <MaterialIcons name="delete" size={20} color="#9AA0B6" />
                  </Pressable>
                </View>

                <Pressable className="flex-row items-center gap-2">
                  <MaterialIcons name="add-circle" size={20} color="#5B55FF" />
                  <Text className="text-sm font-interBold text-royal">Add Multiple Items</Text>
                </Pressable>
              </View>
            </View>

            <View className="mt-5 gap-6">
              <View className="gap-3">
                <Text className="text-sm font-interSemi text-ink">Payment Status</Text>
                <View className="flex-row rounded-2xl bg-fog p-1">
                  <Pressable className="flex-1 rounded-xl bg-white py-2.5">
                    <Text className="text-center text-sm font-interBold text-royal">Paid</Text>
                  </Pressable>
                  <Pressable className="flex-1 rounded-xl py-2.5">
                    <Text className="text-center text-sm font-interBold text-ash">Pending</Text>
                  </Pressable>
                </View>
              </View>

              <View className="gap-3">
                <Text className="text-sm font-interSemi text-ink">Payment Method</Text>
                <View className="flex-row rounded-2xl bg-fog p-1">
                  <Pressable className="flex-1 rounded-xl bg-white py-2.5">
                    <Text className="text-center text-sm font-interBold text-royal">Online</Text>
                  </Pressable>
                  <Pressable className="flex-1 rounded-xl py-2.5">
                    <Text className="text-center text-sm font-interBold text-ash">Cash</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          <View className="absolute bottom-0 left-0 right-0 border-t border-fog bg-white px-4 pb-6 pt-4">
            <View className="gap-4">
              <View className="flex-row items-center justify-between">
                <View>
                  <Text className="text-xs font-interSemi uppercase text-ash">Total Amount</Text>
                  <Text className="text-2xl font-interBold text-royal">$20.49</Text>
                </View>
                <View className="flex-row gap-2">
                  <Pressable className="h-12 w-12 items-center justify-center rounded-2xl bg-fog">
                    <MaterialIcons name="download" size={20} color="#5B5F78" />
                  </Pressable>
                  <Pressable className="h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F7EE]">
                    <MaterialIcons name="share" size={20} color="#16A34A" />
                  </Pressable>
                </View>
              </View>
              <Pressable className="h-14 items-center justify-center rounded-2xl bg-royal shadow-sm" onPress={handleSave}>
                <View className="flex-row items-center gap-2">
                  <Text className="text-lg font-interBold text-white">Save Expense</Text>
                  <MaterialIcons name="arrow-forward" size={20} color="#FFFFFF" />
                </View>
              </Pressable>
              <Pressable
                className="h-12 items-center justify-center rounded-2xl border border-[#DDDCE7]"
                onPress={() => router.push('/(drawer)/invoice/preview')}
              >
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="receipt-long" size={18} color="#5B55FF" />
                  <Text className="text-sm font-interSemi text-royal">Receipt Preview</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </>
      ) : (
        <>
          <View className="pb-52">
            <View className="mt-4">
              <View className="flex-row items-center justify-center rounded-2xl bg-fog p-1">
                <Pressable
                  onPress={() => setLendenType('GAVE')}
                  className={`flex-1 items-center justify-center rounded-xl py-2.5 ${
                    lendenType === 'GAVE' ? 'bg-white' : ''
                  }`}
                >
                  <Text
                    className={`text-sm font-interBold uppercase tracking-wider ${
                      lendenType === 'GAVE' ? 'text-ink' : 'text-ash'
                    }`}
                  >
                    I Gave
                  </Text>
                </Pressable>
                <Pressable
                  onPress={() => setLendenType('TOOK')}
                  className={`flex-1 items-center justify-center rounded-xl py-2.5 ${
                    lendenType === 'TOOK' ? 'bg-white' : ''
                  }`}
                >
                  <Text
                    className={`text-sm font-interBold uppercase tracking-wider ${
                      lendenType === 'TOOK' ? 'text-ink' : 'text-ash'
                    }`}
                  >
                    I Took
                  </Text>
                </Pressable>
              </View>
            </View>

            <View className="mt-6 rounded-3xl border border-[#DDDCE7]/60 bg-white/90 px-5 py-6">
              <View className="items-center py-4">
                <Text className="text-xs font-interSemi uppercase tracking-widest text-ash">Transaction Amount</Text>
                <View className="mt-2 flex-row items-center">
                  <Text className="mr-1 text-2xl font-interBold text-royal">$</Text>
                  <TextInput
                    placeholder="0.00"
                    placeholderTextColor="#C2C6D6"
                    className="w-40 text-center text-4xl font-interBold text-ink"
                  />
                </View>
              </View>

              <View className="my-4 h-px bg-[#DDDCE7]/40" />

              <View className="gap-2">
                <Text className="text-sm font-interSemi text-ash">Party Name</Text>
                <View className="flex-row gap-2">
                  <View className="relative flex-1 h-12 rounded-xl border border-[#DDDCE7] bg-white px-4">
                    <Text className="pt-3 text-base font-inter text-ink">Select Party</Text>
                    <MaterialIcons
                      name="expand-more"
                      size={20}
                      color="#9AA0B6"
                      style={{ position: 'absolute', right: 12, top: 12 }}
                    />
                  </View>
                  <Pressable className="h-12 w-12 items-center justify-center rounded-xl bg-[#EDEBFF]">
                    <MaterialIcons name="person-add" size={20} color="#5B55FF" />
                  </Pressable>
                </View>
              </View>

              <View className="mt-4 gap-2">
                <Text className="text-sm font-interSemi text-ash">Date & Time</Text>
                <View className="relative h-12 rounded-xl border border-[#DDDCE7] bg-white px-4">
                  <Text className="pt-3 text-base font-inter text-ink">Oct 24, 2023 at 2:30 PM</Text>
                  <MaterialIcons
                    name="calendar-month"
                    size={20}
                    color="#9AA0B6"
                    style={{ position: 'absolute', right: 12, top: 12 }}
                  />
                </View>
              </View>

              <View className="mt-4 gap-2">
                <Text className="text-sm font-interSemi text-ash">Notes (Optional)</Text>
                <TextInput
                  placeholder="What's this for?"
                  placeholderTextColor="#B5BACB"
                  className="h-12 rounded-xl border border-[#DDDCE7] bg-white px-4 text-base font-inter text-ink"
                />
              </View>
            </View>

            <View className="mt-6 flex-row gap-3 rounded-2xl border border-[#5B55FF]/10 bg-[#5B55FF]/5 p-4">
              <MaterialIcons name="info" size={16} color="#5B55FF" />
              <Text className="flex-1 text-xs font-inter text-ash">
                This transaction will be recorded in your LenDen ledger with{' '}
                <Text className="font-interBold text-ink">John Doe</Text>. You can edit this entry later.
              </Text>
            </View>
          </View>

          <View className="absolute bottom-0 left-0 right-0 border-t border-[#DDDCE7]/30 bg-white px-4 pb-6 pt-4">
            <View className="gap-3">
              <Pressable className="h-14 items-center justify-center rounded-2xl bg-royal shadow-sm" onPress={handleSave}>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="save" size={18} color="#FFFFFF" />
                  <Text className="text-base font-interBold text-white">Save Transaction</Text>
                </View>
              </Pressable>
              <Pressable className="h-14 items-center justify-center rounded-2xl border border-[#DDDCE7]" onPress={handleSave}>
                <View className="flex-row items-center gap-2">
                  <MaterialIcons name="share" size={18} color="#121118" />
                  <Text className="text-base font-interSemi text-ink">Save & Share Receipt</Text>
                </View>
              </Pressable>
            </View>
          </View>
        </>
      )}
    </Screen>
  );
}
