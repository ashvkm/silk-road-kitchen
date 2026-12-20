import { Text, View } from 'react-native';
import { colors } from '../../constants/theme';

export default function MenuScreen() {
  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.background,
      padding: 24,
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        Menu
      </Text>
      <Text style={{ fontSize: 16 }}>
        Our dishes will appear here.
      </Text>
    </View>
  );
}
