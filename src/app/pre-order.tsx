import { useState } from 'react';
import { Text, View, ScrollView } from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useBooking, arrival } from '../context/BookingContext';
import { menuItems, formatPrice } from '../data/menu';
import { styles } from '../constants/bookingStyles';
import AppButton from '../components/AppButton';

export default function PreOrder() {
  const router = useRouter();
  const { draft, items, changeQuantity, confirm } = useBooking();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  if (!draft) {
    return (
      <View style={styles.content}>
        <Text style={styles.body}>Book a table first.</Text>
        <AppButton title="Book a table"
          onPress={() => router.push('/book-table')} />
      </View>
    );
  }

  const total = items.reduce((sum, item) =>
    sum + (menuItems.find(d => d.id === item.menuItemId)?.price ?? 0)
      * item.quantity, 0);

  const eligible =
    arrival(draft.date, draft.time).getTime() - Date.now() >= 7200000;

  async function finish() {
    if (busy) return;
    setBusy(true);
    try {
      const booking = await confirm();
      if (!booking) {
        setMessage('Booking unavailable or pre-order deadline passed.');
        return;
      }
      router.replace({
        pathname: '/confirmation',
        params: { id: booking.id },
      } as Href);
    } catch {
      setMessage('Could not save booking. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Your pre-order</Text>

      <View style={styles.card}>
        <Text style={styles.body}>{draft.date} at {draft.time}</Text>
        <Text style={styles.body}>{draft.guests} guests</Text>
      </View>

      {!eligible && (
        <Text style={styles.message}>
          Pre-orders require at least two hours before arrival.
        </Text>
      )}

      {items.length === 0 &&
        <Text style={styles.body}>No dishes selected yet.</Text>}

      {items.map(item => {
        const dish = menuItems.find(d => d.id === item.menuItemId);
        if (!dish) return null;

        return (
          <View key={dish.id} style={styles.card}>
            <Text style={styles.heading}>{dish.name}</Text>
            <Text style={styles.body}>
              {formatPrice(dish.price * item.quantity)}
            </Text>

            <View style={styles.row}>
              <AppButton title="−"
                onPress={() => changeQuantity(dish.id, -1)} />
              <Text style={styles.heading}>{item.quantity}</Text>
              <AppButton title="+"
                onPress={() => changeQuantity(dish.id, 1)} />
            </View>
          </View>
        );
      })}

      <Text style={styles.heading}>Total: {formatPrice(total)}</Text>

      {eligible && <AppButton title="Add dishes" secondary
        onPress={() => router.push('/(tabs)/menu')} />}

      <AppButton title={busy ? 'Saving...' : 'Confirm booking'}
        onPress={finish} />

      {!!message && <Text style={styles.message}>{message}</Text>}
    </ScrollView>
  );
}
