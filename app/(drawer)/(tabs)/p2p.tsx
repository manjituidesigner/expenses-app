import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View } from 'react-native';

export default function P2PScreen() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/(drawer)/people');
  }, [router]);

  return (
    <View />
  );
}
