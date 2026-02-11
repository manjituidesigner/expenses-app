import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const reportHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font-family: Inter, Arial, sans-serif; background: #f6f6f8; color: #121118; padding: 24px; }
      .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
      .title { font-size: 22px; font-weight: 800; }
      .pill { background: rgba(75,43,238,0.1); color: #4b2bee; padding: 6px 12px; border-radius: 999px; font-weight: 700; }
      .card { background: #ffffff; border-radius: 16px; padding: 16px; border: 1px solid #eef0f7; }
      .row { display: flex; gap: 12px; }
      .stat { flex: 1; background: #f6f6f8; border-radius: 12px; padding: 12px; border: 1px solid #eef0f7; }
      .chart { background: #ffffff; border-radius: 16px; padding: 20px; border: 1px solid #eef0f7; }
      .bars { display: grid; grid-auto-flow: column; gap: 12px; align-items: end; height: 160px; margin-top: 16px; }
      .bar { width: 32px; border-radius: 6px 6px 0 0; background: rgba(75,43,238,0.4); }
      .bar.primary { background: #4b2bee; }
      .labels { display: grid; grid-auto-flow: column; gap: 12px; margin-top: 8px; font-size: 11px; color: #6a6f85; text-transform: uppercase; letter-spacing: 0.1em; }
      .item { display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #ffffff; border-radius: 14px; margin-top: 10px; }
      .tag { font-size: 12px; font-weight: 700; }
      .p2p { background: #4b2bee; color: #ffffff; border-radius: 16px; padding: 16px; margin-top: 16px; }
    </style>
  </head>
  <body>
    <div class="header">
      <div class="title">Monthly Report</div>
      <div class="pill">Oct 2023</div>
    </div>
    <div class="card">
      <div style="color:#6a6f85; text-transform:uppercase; letter-spacing:0.1em; font-size:12px;">Total Spending</div>
      <div style="font-size:36px; font-weight:800; margin-top:6px;">$3,240.50</div>
    </div>
    <div class="row" style="margin-top:16px;">
      <div class="stat">
        <div style="color:#6a6f85; font-size:12px;">Budget</div>
        <div style="font-weight:700; margin-top:6px;">$4,000.00</div>
      </div>
      <div class="stat">
        <div style="color:#6a6f85; font-size:12px;">Remaining</div>
        <div style="font-weight:700; margin-top:6px; color:#4b2bee;">$759.50</div>
      </div>
    </div>
    <div class="chart" style="margin-top:16px;">
      <div style="font-weight:700;">Expense Distribution</div>
      <div class="bars">
        <div class="bar" style="height:35%;"></div>
        <div class="bar" style="height:15%; opacity:0.7;"></div>
        <div class="bar primary" style="height:90%;"></div>
        <div class="bar" style="height:45%;"></div>
        <div class="bar" style="height:25%; opacity:0.6;"></div>
      </div>
      <div class="labels">
        <span>Gro</span><span>Pet</span><span style="color:#4b2bee;">Rent</span><span>Bill</span><span>Oth</span>
      </div>
    </div>
    <div style="margin-top:20px; font-weight:700; font-size:18px;">Category Breakdown</div>
    <div class="item">
      <div>
        <div style="font-weight:700;">Rent & Mortgage</div>
        <div style="font-size:12px; color:#6a6f85;">40% of total spend</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;">$1,200.00</div>
        <div class="tag" style="color:#22c55e;">On Budget</div>
      </div>
    </div>
    <div class="item">
      <div>
        <div style="font-weight:700;">Grocery</div>
        <div style="font-size:12px; color:#6a6f85;">15% of total spend</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;">$450.00</div>
        <div class="tag" style="color:#ef4444;">+5% vs last m</div>
      </div>
    </div>
    <div class="item">
      <div>
        <div style="font-weight:700;">Petrol & Travel</div>
        <div style="font-size:12px; color:#6a6f85;">4% of total spend</div>
      </div>
      <div style="text-align:right;">
        <div style="font-weight:700;">$120.00</div>
        <div class="tag" style="color:#6a6f85;">Steady</div>
      </div>
    </div>
    <div class="p2p">
      <div style="text-transform:uppercase; letter-spacing:0.1em; font-size:12px; opacity:0.8;">P2P Debt Balance</div>
      <div style="font-size:20px; font-weight:700; margin-top:6px;">You're owed $320.00</div>
      <div style="font-size:10px; opacity:0.7; margin-top:4px;">Calculated from shared expenses</div>
    </div>
  </body>
</html>
`;

export default function ReportsScreen() {
  const router = useRouter();

  const createPdf = async () => {
    const { uri } = await Print.printToFileAsync({ html: reportHtml });
    return uri;
  };

  const handleDownload = async () => {
    const uri = await createPdf();
    if (Platform.OS === 'web') {
      const response = await fetch(uri);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'monthly-report.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  };

  const handleShare = async () => {
    const uri = await createPdf();
    if (await Sharing.isAvailableAsync()) {
      await Sharing.shareAsync(uri);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between border-b border-fog bg-white/90 px-4 py-4">
        <View className="flex-row items-center gap-3">
          <Pressable
            className="h-10 w-10 items-center justify-center rounded-full"
            onPress={() => router.back()}
          >
            <MaterialIcons name="arrow-back-ios-new" size={18} color="#121118" />
          </Pressable>
          <Text className="text-xl font-interBold text-ink">Monthly Report</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <Pressable className="h-9 w-9 items-center justify-center rounded-xl bg-[#5B55FF]/10" onPress={handleDownload}>
            <MaterialIcons name="download" size={18} color="#5B55FF" />
          </Pressable>
          <Pressable className="h-9 w-9 items-center justify-center rounded-xl bg-[#5B55FF]/10" onPress={handleShare}>
            <MaterialIcons name="share" size={18} color="#5B55FF" />
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }} className="px-4">
        <View className="pt-6">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-interSemi uppercase tracking-wider text-ash">Total Spending</Text>
              <Text className="mt-1 text-4xl font-interBold text-ink">$3,240.50</Text>
            </View>
            <View className="flex-row items-center gap-2 rounded-full bg-[#5B55FF]/10 px-3 py-1.5">
              <Text className="text-sm font-interBold text-royal">Oct 2023</Text>
              <MaterialIcons name="expand-more" size={18} color="#5B55FF" />
            </View>
          </View>

          <View className="mt-5 flex-row gap-4">
            <View className="flex-1 rounded-2xl border border-fog bg-[#F6F6F8] p-4">
              <Text className="text-xs font-inter text-ash">Budget</Text>
              <Text className="mt-1 text-lg font-interBold text-ink">$4,000.00</Text>
            </View>
            <View className="flex-1 rounded-2xl border border-fog bg-[#F6F6F8] p-4">
              <Text className="text-xs font-inter text-ash">Remaining</Text>
              <Text className="mt-1 text-lg font-interBold text-royal">$759.50</Text>
            </View>
          </View>
        </View>

        <View className="mt-6 rounded-2xl border border-fog bg-white p-6">
          <Text className="text-base font-interBold text-ink">Expense Distribution</Text>
          <View className="mt-6 flex-row items-end justify-between">
            {[35, 15, 90, 45, 25].map((height, index) => (
              <View key={`${height}-${index}`} className="flex-1 items-center">
                <View className="w-8 items-end justify-end">
                  <View
                    style={{ height: `${height}%` }}
                    className={`w-8 rounded-t-md ${
                      index === 2 ? 'bg-royal' : index === 1 ? 'bg-royal/60' : 'bg-royal/40'
                    }`}
                  />
                </View>
                <Text className={`mt-2 text-[11px] font-interBold uppercase tracking-wider ${index === 2 ? 'text-royal' : 'text-ash'}`}>
                  {['Gro', 'Pet', 'Rent', 'Bill', 'Oth'][index]}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-6">
          <View className="flex-row items-center justify-between px-1">
            <Text className="text-xl font-interBold text-ink">Category Breakdown</Text>
            <Text className="text-sm font-interSemi text-royal">View All</Text>
          </View>

          <View className="mt-4 gap-3">
            <View className="flex-row items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <View className="flex-row items-center gap-4">
                <View className="h-12 w-12 items-center justify-center rounded-xl bg-[#5B55FF]/10">
                  <MaterialIcons name="house" size={20} color="#5B55FF" />
                </View>
                <View>
                  <Text className="text-base font-interBold text-ink">Rent & Mortgage</Text>
                  <Text className="text-xs font-inter text-ash">40% of total spend</Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-base font-interBold text-ink">$1,200.00</Text>
                <Text className="text-xs font-interBold text-green-500">On Budget</Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <View className="flex-row items-center gap-4">
                <View className="h-12 w-12 items-center justify-center rounded-xl bg-[#FDE68A]">
                  <MaterialIcons name="shopping-cart" size={20} color="#F59E0B" />
                </View>
                <View>
                  <Text className="text-base font-interBold text-ink">Grocery</Text>
                  <Text className="text-xs font-inter text-ash">15% of total spend</Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-base font-interBold text-ink">$450.00</Text>
                <Text className="text-xs font-interBold text-red-500">+5% vs last m</Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
              <View className="flex-row items-center gap-4">
                <View className="h-12 w-12 items-center justify-center rounded-xl bg-[#D1FAE5]">
                  <MaterialIcons name="local-gas-station" size={20} color="#10B981" />
                </View>
                <View>
                  <Text className="text-base font-interBold text-ink">Petrol & Travel</Text>
                  <Text className="text-xs font-inter text-ash">4% of total spend</Text>
                </View>
              </View>
              <View className="items-end">
                <Text className="text-base font-interBold text-ink">$120.00</Text>
                <Text className="text-xs font-interBold text-ash">Steady</Text>
              </View>
            </View>
          </View>

          <View className="mt-5 rounded-2xl bg-royal p-4 text-white shadow-sm">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-xs font-interSemi uppercase tracking-widest text-white/80">P2P Debt Balance</Text>
                <Text className="mt-1 text-xl font-interBold">You're owed $320.00</Text>
                <Text className="mt-1 text-[10px] text-white/70">Calculated from shared expenses</Text>
              </View>
              <View className="rounded-xl bg-white/20 p-2">
                <MaterialIcons name="group" size={18} color="#FFFFFF" />
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-fog bg-white/90 px-4 py-4">
        <Pressable className="h-14 items-center justify-center rounded-2xl bg-royal shadow-sm">
          <Text className="text-base font-interBold text-white">View All Transactions</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
