import { useLocalSearchParams, useRouter } from 'expo-router';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import AppButton from '../../components/AppButton';
import { colors } from '../../constants/theme';
import { formatPrice, menuItems } from '../../data/menu';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const dish = menuItems.find((item) => item.id === id);

  if (!dish) {
    return (
      <View style={styles.content}>
        <Text style={styles.body}>Dish not found.</Text>
        <AppButton
          title="Back to menu"
          onPress={() => router.replace('/(tabs)/menu')}
        />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={dish.image} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{dish.name}</Text>

        <Text style={styles.price}>
          {formatPrice(dish.price)}
        </Text>

        <Text style={styles.heading}>Description</Text>
        <Text style={styles.body}>{dish.description}</Text>

        <Text style={styles.heading}>Ingredients</Text>
        <Text style={styles.body}>{dish.ingredients}</Text>

        <Text style={styles.heading}>Preparation time</Text>
        <Text style={styles.body}>
          {dish.prepTime} minutes
        </Text>

        <AppButton
          title="Back to menu"
          onPress={() => router.replace('/(tabs)/menu')}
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
    height: 280,
  },
  content: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colors.primary,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
});