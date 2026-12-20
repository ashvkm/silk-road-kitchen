import { useRouter } from 'expo-router';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import AppButton from '../../components/AppButton';
import { colors } from '../../constants/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Image
        source={require('../../../assets/images/restaurant.jpeg')}
        style={styles.image}
        accessibilityLabel="Silk Road Kitchen restaurant"
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          Welcome to Silk Road Kitchen
        </Text>

        <Text style={styles.subtitle}>
          Traditional Uzbek cuisine
        </Text>

        <Text style={styles.hours}>
          Open daily 11:00–23:00
        </Text>

        <AppButton
          title="Book a table"
          onPress={() => router.push('/book-table')}
        />

        <AppButton
          title="View menu"
          secondary
          onPress={() => router.push('/(tabs)/menu')}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 240,
    resizeMode: 'cover',
  },
  content: {
    padding: 24,
    gap: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: colors.muted,
    textAlign: 'center',
  },
  hours: {
    fontSize: 16,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 12,
  },
});
