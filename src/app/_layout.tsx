import { Stack } from 'expo-router';
import { colors } from '../constants/theme';
import { BookingProvider } from '../context/BookingContext';

export default function RootLayout() {
  return (
    <BookingProvider>
      <Stack screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.white,
      }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="book-table" options={{ title: 'Book a table' }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish Details' }} />
      </Stack>
    </BookingProvider>
  );
}
