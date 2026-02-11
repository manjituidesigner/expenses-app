import { Drawer } from 'expo-router/drawer';
import DrawerContent from '../../src/components/DrawerContent';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: '#FFFFFF', width: '85%' },
        overlayColor: 'rgba(20,20,20,0.3)',
        drawerActiveTintColor: '#0E1022',
        drawerInactiveTintColor: '#6A6F85',
      }}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      <Drawer.Screen name="(tabs)" options={{ title: 'Calendar' }} />
      <Drawer.Screen name="menu" options={{ title: 'Menu' }} />
      <Drawer.Screen name="calendars" options={{ title: 'Calendars' }} />
      <Drawer.Screen name="people" options={{ title: 'People' }} />
      <Drawer.Screen name="reminders" options={{ title: 'Reminders' }} />
      <Drawer.Screen name="reports" options={{ title: 'Reports' }} />
      <Drawer.Screen name="compare" options={{ title: 'Compare' }} />
    </Drawer>
  );
}
