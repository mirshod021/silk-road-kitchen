import { Image, Text, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, Button } from '../../components/ui';
import { colors } from '../../lib/theme';
export default function Home() {
  const router = useRouter();
  return (
    <Screen>
      <View style={styles.brand}>
        <Text style={styles.name}>{'Silk Road\nKitchen'}</Text>
        <Text style={styles.sub}>Authentic Uzbek dining in Tashkent</Text>
      </View>
      <View style={styles.photo}>
        <Image
          source={require('../../../assets/restaurant/interior.jpg')}
          accessibilityLabel="Silk Road Kitchen dining room"
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <View style={styles.hours}>
        <View style={styles.dot} />
        <Text style={styles.hoursText}>Open daily 11:00–23:00</Text>
      </View>
      <Button label="Book a table" onPress={() => router.push('/book-table')} />
      <Button label="View menu" secondary onPress={() => router.push('/menu')} />
      <Text style={styles.note}>
        Pre-order your dishes at least 2 hours before your reservation.
      </Text>
    </Screen>
  );
}
const styles = StyleSheet.create({
  brand: { gap: 6, paddingVertical: 8 },

  name: { fontSize: 49, fontWeight: '800', lineHeight: 49, letterSpacing: -2, color: colors.green },
  sub: { fontSize: 16, lineHeight: 24, color: colors.muted },
  photo: {
    width: '100%',
    aspectRatio: 1.55,
    maxHeight: 295,
    borderRadius: 21,
    overflow: 'hidden',
    backgroundColor: colors.soft,
  },
  image: { width: '100%', height: '100%' },
  note: { fontSize: 15, lineHeight: 22, color: colors.muted, textAlign: 'center', paddingTop: 5 },
  hours: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.green },
  hoursText: { fontSize: 16, color: colors.green, fontWeight: '600' },
});
