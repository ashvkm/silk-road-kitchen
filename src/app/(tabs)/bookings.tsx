import { Text, View } from 'react-native';
import { colors } from '../../constants/theme';

export default function BookingsScreen() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.background,
      padding: 24,
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        My Bookings
      </Text>
      <Text style={{ fontSize: 16 }}>
        You have no bookings yet.
      </Text>
    </View>
  );
}
