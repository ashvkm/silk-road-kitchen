import { Text, View } from 'react-native';
import { colors } from '../constants/theme';

export default function BookTableScreen() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.background,
      padding: 24,
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Book a table
      </Text>
      <Text style={{ fontSize: 16 }}>
        Choose your date, time and number of guests.
      </Text>
    </View>
  );
}
