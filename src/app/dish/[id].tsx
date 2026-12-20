import { useState } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import { menuItems, formatPrice } from '../../data/menu';
import { useBooking, arrival } from '../../context/BookingContext';
import { styles } from '../../constants/bookingStyles';
import AppButton from '../../components/AppButton';

export default function DishDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { draft, changeQuantity } = useBooking();
  const [quantity, setQuantity] = useState(1);
  const dish = menuItems.find(d => d.id === id);

  if (!dish) {
    return <Text>Dish not found.</Text>;
  }

  const eligible = draft &&
    arrival(draft.date, draft.time).getTime() - Date.now() >= 7200000;

  return (
    <ScrollView style={styles.screen}>
      <Image source={dish.image}
        style={{ width: '100%', height: 280 }} />

      <View style={styles.content}>
        <Text style={styles.title}>{dish.name}</Text>
        <Text style={styles.heading}>{formatPrice(dish.price)}</Text>
        <Text style={styles.body}>{dish.description}</Text>
        <Text style={styles.heading}>Ingredients</Text>
        <Text style={styles.body}>{dish.ingredients}</Text>
        <Text style={styles.body}>
          Preparation: {dish.prepTime} minutes
        </Text>

        {eligible && (
          <>
            <View style={styles.row}>
              <AppButton title="−" onPress={() =>
                setQuantity(Math.max(1, quantity - 1))} />
              <Text style={styles.heading}>{quantity}</Text>
              <AppButton title="+" onPress={() =>
                setQuantity(quantity + 1)} />
            </View>

            <AppButton title="Add to pre-order" onPress={() => {
              changeQuantity(dish.id, quantity);
              router.navigate('/pre-order' as Href);
            }} />
          </>
        )}

        <AppButton title="Back to menu" secondary
          onPress={() => router.navigate('/(tabs)/menu')} />
      </View>
    </ScrollView>
  );
}
