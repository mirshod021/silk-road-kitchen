import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tabs } from 'expo-router';
import { Text, type ColorValue } from 'react-native';
import { colors } from '../../lib/theme';
const symbol =
  (glyph: string) =>
  ({ color }: { color: ColorValue | null | undefined }) => (
    <Text style={{ color: color ?? colors.muted, fontSize: 24, fontWeight: '700' }}>{glyph}</Text>
  );
export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.paper,
          borderTopColor: colors.border,
          height: 70 + bottom,
          paddingTop: 7,
          paddingBottom: 7 + bottom,
        },
        tabBarLabelStyle: { fontSize: 13, fontWeight: '700' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: symbol('⌂') }} />
      <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarIcon: symbol('≡') }} />
      <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarIcon: symbol('▤') }} />
    </Tabs>
  );
}
