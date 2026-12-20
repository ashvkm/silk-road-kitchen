import { useState } from 'react';
import {
  Text, View, TextInput, Pressable, ScrollView,
} from 'react-native';
import { useRouter, type Href } from 'expo-router';
import { useBooking, arrival, findTable } from '../context/BookingContext';
import { styles } from '../constants/bookingStyles';
import AppButton from '../components/AppButton';

const times = Array.from({ length: 11 }, (_, i) => `${11 + i}:00`);

function dateKey(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

export default function BookTable() {
  const router = useRouter();
  const { bookings, setDraft, ready } = useBooking();

  const dates = Array.from({ length: 7 }, (_, i) => {
    const day = new Date();
    day.setDate(day.getDate() + i);
    return day;
  });

  const [date, setDate] = useState(dateKey(new Date()));
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(4);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [tableId, setTableId] = useState<number | null>(null);

  function reset() {
    setTableId(null);
    setMessage('');
  }

  function check() {
    reset();

    if (!ready) {
      setMessage('Bookings are still loading.');
      return;
    }

    if (!name.trim() || !phone.trim()) {
      setMessage('Enter your name and phone number.');
      return;
    }

    if (arrival(date, time).getTime() <= Date.now()) {
      setMessage('Select a future time.');
      return;
    }

    const table = findTable(date, time, guests, bookings);

    if (table) {
      setTableId(table.number);
      setMessage(`Table ${table.number} is available!`);
    } else {
      const alternative = times.find(t =>
        arrival(date, t).getTime() > Date.now() &&
        findTable(date, t, guests, bookings)
      );

      setMessage(alternative
        ? `No table available. Try ${alternative}.`
        : 'No table available. Choose another date.');
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Reserve your table</Text>
      <Text style={styles.heading}>Date</Text>

      <View style={styles.row}>
        {dates.map(day => {
          const key = dateKey(day);
          return (
            <Pressable key={key}
              style={[styles.option, date === key && styles.active]}
              onPress={() => { setDate(key); reset(); }}>
              <Text style={[styles.body, date === key && styles.activeText]}>
                {day.toLocaleDateString('en-GB', {
                  weekday: 'short', day: 'numeric', month: 'short'
                })}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.heading}>Time</Text>
      <View style={styles.row}>
        {times.map(t => (
          <Pressable key={t}
            style={[styles.option, t === time && styles.active]}
            onPress={() => { setTime(t); reset(); }}>
            <Text style={[styles.body, t === time && styles.activeText]}>
              {t}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.heading}>Guests: {guests}</Text>
      <View style={styles.row}>
        <AppButton title="−" onPress={() => {
          setGuests(Math.max(1, guests - 1)); reset();
        }} />
        <AppButton title="+" onPress={() => {
          setGuests(Math.min(8, guests + 1)); reset();
        }} />
      </View>

      <TextInput style={styles.input}
        placeholder="Your name"
        value={name}
        onChangeText={v => { setName(v); reset(); }} />

      <TextInput style={styles.input}
        placeholder="Phone number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={v => { setPhone(v); reset(); }} />

      <AppButton title="Check availability" onPress={check} />

      {!!message && <Text style={styles.message}>{message}</Text>}

      {tableId !== null && (
        <AppButton title="Continue to pre-order" onPress={() => {
          setDraft({ name, phone, date, time, guests, tableId });
          router.push('/pre-order' as Href);
        }} />
      )}
    </ScrollView>
  );
}
