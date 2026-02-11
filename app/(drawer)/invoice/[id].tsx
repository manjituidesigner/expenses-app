import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const receiptHtml = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font-family: Inter, Arial, sans-serif; background: #f6f6f8; color: #121118; padding: 24px; }
      .card { background: #ffffff; border-radius: 16px; box-shadow: 0 10px 30px rgba(17, 16, 30, 0.08); overflow: hidden; }
      .header { text-align: center; padding: 24px; border-bottom: 1px dashed #e5e7ef; }
      .logo { height: 80px; width: 80px; border-radius: 999px; background: #e5e7f5; margin: 0 auto 12px; }
      .pill { display: inline-block; margin-top: 8px; padding: 6px 12px; border-radius: 999px; background: #5b55ff1a; color: #5b55ff; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
      .section { padding: 24px; }
      .meta { display: flex; gap: 16px; font-size: 12px; color: #6a6f85; text-transform: uppercase; letter-spacing: 0.08em; }
      .meta strong { display: block; font-size: 14px; color: #121118; margin-top: 6px; text-transform: none; letter-spacing: 0; }
      .table-head { display: flex; justify-content: space-between; margin-top: 16px; font-size: 12px; color: #6a6f85; text-transform: uppercase; letter-spacing: 0.08em; }
      .row { display: flex; justify-content: space-between; margin-top: 12px; font-size: 14px; }
      .row .desc { flex: 1; margin-right: 16px; }
      .row .qty { width: 40px; text-align: center; }
      .row .price { width: 60px; text-align: right; }
      .totals { margin-top: 20px; border-top: 1px solid #eef0f7; padding-top: 16px; }
      .totals .line { display: flex; justify-content: space-between; font-size: 14px; margin-top: 8px; color: #6a6f85; }
      .totals .final { display: flex; justify-content: space-between; margin-top: 16px; font-size: 18px; font-weight: 700; color: #121118; }
      .tear { height: 10px; background: radial-gradient(circle, transparent 0, transparent 50%, #f6f6f8 50%, #f6f6f8 100%); background-size: 10px 10px; background-repeat: repeat-x; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="header">
        <div class="logo"></div>
        <h2 style="margin:0; font-size: 20px;">Whole Foods Market</h2>
        <p style="margin:6px 0 0; color:#6a6f85;">123 Market St, San Francisco, CA</p>
        <div class="pill">Status: Paid</div>
      </div>
      <div class="section">
        <div class="meta">
          <div>
            Date & Time
            <strong>Oct 24, 2023 • 02:45 PM</strong>
          </div>
          <div>
            Transaction ID
            <strong>#882910452</strong>
          </div>
        </div>
        <div class="table-head">
          <span>Description</span>
          <div style="display:flex; gap:32px;">
            <span>Qty</span>
            <span style="width:60px; text-align:right;">Price</span>
          </div>
        </div>
        <div class="row">
          <div class="desc">Organic Whole Milk (1 Gallon)</div>
          <div style="display:flex; gap:32px;">
            <div class="qty">1</div>
            <div class="price">$5.50</div>
          </div>
        </div>
        <div class="row">
          <div class="desc">Hass Avocado Large</div>
          <div style="display:flex; gap:32px;">
            <div class="qty">3</div>
            <div class="price">$6.00</div>
          </div>
        </div>
        <div class="row">
          <div class="desc">Artisan Sourdough Loaf</div>
          <div style="display:flex; gap:32px;">
            <div class="qty">1</div>
            <div class="price">$8.25</div>
          </div>
        </div>
        <div class="totals">
          <div class="line"><span>Subtotal</span><span>$19.75</span></div>
          <div class="line"><span>Service Fee (5%)</span><span>$0.99</span></div>
          <div class="line"><span>Tax (8.5%)</span><span>$1.68</span></div>
          <div class="final"><span>Total Amount</span><span style="color:#5b55ff;">$22.42</span></div>
        </div>
      </div>
      <div class="tear"></div>
    </div>
    <p style="margin-top: 16px; text-align:center; color:#6a6f85; font-size:12px;">Payment completed via Apple Pay (Visa •••• 4242)</p>
    <p style="margin-top: 6px; text-align:center; color:#6a6f85; font-size:10px; text-transform: uppercase; letter-spacing: 0.12em;">Digital Receipt Reference: REQ-2023-X99</p>
  </body>
</html>
`;

export default function InvoiceScreen() {
  const router = useRouter();
  const tearDots = Array.from({ length: 30 }, (_, i) => i);

  const createPdf = async () => {
    const { uri } = await Print.printToFileAsync({ html: receiptHtml });
    return uri;
  };

  const handleDownload = async () => {
    const uri = await createPdf();
    if (Platform.OS === 'web') {
      const response = await fetch(uri);
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'receipt.pdf';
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
    <SafeAreaView className="flex-1 bg-[#F6F6F8]">
      <View className="flex-row items-center justify-between border-b border-fog bg-white px-4 py-3">
        <Pressable className="h-12 w-12 items-center justify-center" onPress={() => router.back()}>
          <MaterialIcons name="arrow-back-ios" size={20} color="#121118" />
        </Pressable>
        <Text className="flex-1 text-center text-lg font-interBold text-ink">Receipt Preview</Text>
        <Pressable className="h-12 w-12 items-center justify-center">
          <MaterialIcons name="more-horiz" size={22} color="#121118" />
        </Pressable>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 140 }}>
        <View className="mt-4 rounded-2xl bg-fog p-1">
          <View className="flex-row rounded-xl bg-white p-1">
            <View className="flex-1 items-center justify-center rounded-lg bg-white py-2">
              <Text className="text-sm font-interSemi text-ink">Receipt View</Text>
            </View>
            <View className="flex-1 items-center justify-center rounded-lg py-2">
              <Text className="text-sm font-interSemi text-ash">Transaction Details</Text>
            </View>
          </View>
        </View>

        <View className="mt-6 overflow-hidden rounded-2xl bg-white shadow-sm">
          <View className="items-center border-b border-dashed border-fog px-6 py-6">
            <View className="h-20 w-20 rounded-full border-2 border-white shadow-sm">
              <View className="h-full w-full rounded-full bg-[#E5E7F5]" />
            </View>
            <Text className="mt-4 text-xl font-interBold text-ink">Whole Foods Market</Text>
            <Text className="mt-1 text-sm font-inter text-ash">123 Market St, San Francisco, CA</Text>
            <View className="mt-3 rounded-full bg-[#5B55FF]/10 px-3 py-1">
              <Text className="text-xs font-interBold uppercase tracking-wider text-royal">Status: Paid</Text>
            </View>
          </View>

          <View className="px-6 py-6">
            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text className="text-[10px] font-interBold uppercase tracking-wider text-ash">Date & Time</Text>
                <Text className="mt-1 text-sm font-interSemi text-ink">Oct 24, 2023 • 02:45 PM</Text>
              </View>
              <View className="flex-1">
                <Text className="text-[10px] font-interBold uppercase tracking-wider text-ash">Transaction ID</Text>
                <Text className="mt-1 text-sm font-interSemi text-ink">#882910452</Text>
              </View>
            </View>

            <View className="mt-6 border-t border-fog pt-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-xs font-interBold uppercase tracking-wider text-ash">Description</Text>
                <View className="flex-row gap-8">
                  <Text className="text-xs font-interBold uppercase tracking-wider text-ash">Qty</Text>
                  <Text className="w-12 text-right text-xs font-interBold uppercase tracking-wider text-ash">Price</Text>
                </View>
              </View>

              <View className="mt-4 gap-4">
                <View className="flex-row items-start justify-between">
                  <Text className="flex-1 text-sm font-interSemi text-ink">Organic Whole Milk (1 Gallon)</Text>
                  <View className="flex-row gap-8">
                    <Text className="text-sm font-interSemi text-ink">1</Text>
                    <Text className="w-12 text-right text-sm font-interSemi text-ink">$5.50</Text>
                  </View>
                </View>
                <View className="flex-row items-start justify-between">
                  <Text className="flex-1 text-sm font-interSemi text-ink">Hass Avocado Large</Text>
                  <View className="flex-row gap-8">
                    <Text className="text-sm font-interSemi text-ink">3</Text>
                    <Text className="w-12 text-right text-sm font-interSemi text-ink">$6.00</Text>
                  </View>
                </View>
                <View className="flex-row items-start justify-between">
                  <Text className="flex-1 text-sm font-interSemi text-ink">Artisan Sourdough Loaf</Text>
                  <View className="flex-row gap-8">
                    <Text className="text-sm font-interSemi text-ink">1</Text>
                    <Text className="w-12 text-right text-sm font-interSemi text-ink">$8.25</Text>
                  </View>
                </View>
              </View>
            </View>

            <View className="mt-8 border-t border-fog pt-4">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm font-inter text-ash">Subtotal</Text>
                <Text className="text-sm font-interSemi text-ink">$19.75</Text>
              </View>
              <View className="mt-2 flex-row items-center justify-between">
                <Text className="text-sm font-inter text-ash">Service Fee (5%)</Text>
                <Text className="text-sm font-interSemi text-ink">$0.99</Text>
              </View>
              <View className="mt-2 flex-row items-center justify-between">
                <Text className="text-sm font-inter text-ash">Tax (8.5%)</Text>
                <Text className="text-sm font-interSemi text-ink">$1.68</Text>
              </View>
              <View className="mt-4 flex-row items-center justify-between border-t border-fog pt-4">
                <Text className="text-lg font-interBold text-ink">Total Amount</Text>
                <Text className="text-2xl font-interBold text-royal">$22.42</Text>
              </View>
            </View>
          </View>

          <View className="flex-row justify-between bg-[#F6F6F8] px-2 py-2">
            {tearDots.map((dot) => (
              <View key={dot} className="h-2 w-2 rounded-full bg-white" />
            ))}
          </View>
        </View>

        <View className="mt-6 items-center px-4">
          <Text className="text-xs font-inter text-ash">Payment completed via Apple Pay (Visa •••• 4242)</Text>
          <Text className="mt-1 text-[10px] font-interBold uppercase tracking-widest text-ash">
            Digital Receipt Reference: REQ-2023-X99
          </Text>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-fog bg-white/95 px-4 pb-8 pt-4">
        <View className="gap-3">
          <Pressable className="h-14 items-center justify-center rounded-2xl bg-royal shadow-sm" onPress={handleShare}>
            <View className="flex-row items-center gap-2">
              <MaterialIcons name="share" size={18} color="#FFFFFF" />
              <Text className="text-base font-interBold text-white">Share to WhatsApp</Text>
            </View>
          </Pressable>
          <Pressable className="h-14 items-center justify-center rounded-2xl border border-[#5B55FF]/20 bg-white" onPress={handleDownload}>
            <View className="flex-row items-center gap-2">
              <MaterialIcons name="file-download" size={18} color="#5B55FF" />
              <Text className="text-base font-interBold text-royal">Download PDF</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
