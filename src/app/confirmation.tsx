import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useBooking } from '../context/BookingContext';
import { menuItems, formatPrice } from '../data/menu';
import { styles } from '../constants/bookingStyles';
import AppButton from '../components/AppButton';

export default function Confirmation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings } = useBooking();
  const booking = bookings.find(b => b.id === id);

  if (!booking) return <Text>Booking not found.</Text>;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'Confirmation' }} />

      <Text style={{
        fontSize: 64, color: '#244D3B', textAlign: 'center'
      }}>✓</Text>

      <Text style={styles.title}>Booking confirmed!</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>{booking.id}</Text>
        <Text style={styles.body}>{booking.date} at {booking.time}</Text>
        <Text style={styles.body}>{booking.guests} guests</Text>
        <Text style={styles.body}>Table {booking.tableId}</Text>

        {booking.items.map(item => (
          <Text key={item.menuItemId} style={styles.body}>
            {menuItems.find(d => d.id === item.menuItemId)?.name}
            {' × '}{item.quantity}
          </Text>
        ))}

        <Text style={styles.heading}>
          Total: {formatPrice(booking.total)}
        </Text>

        {booking.items.length > 0 && (
          <Text style={styles.body}>
            Kitchen preparation: {new Date(
              booking.cookingStartTime
            ).toLocaleTimeString([], {
              hour: '2-digit', minute: '2-digit'
            })}
            {' — simulated'}
          </Text>
        )}
      </View>

      <AppButton title="My Bookings"
        onPress={() => router.replace('/(tabs)/bookings')} />
    </ScrollView>
  );
}
