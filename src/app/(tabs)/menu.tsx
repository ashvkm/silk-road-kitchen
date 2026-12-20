import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import DishCard from '../../components/DishCard';
import { colors } from '../../constants/theme';
import { categories, menuItems } from '../../data/menu';

export default function MenuScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredItems =
    selectedCategory === 'All'
      ? menuItems
      : menuItems.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Our Menu</Text>

      <Text style={styles.subtitle}>
        Discover traditional Uzbek cuisine
      </Text>

      <View style={styles.filters}>
        {categories.map((category) => (
          <Pressable
            key={category}
            accessibilityRole="button"
            accessibilityState={{
              selected: selectedCategory === category,
            }}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.filter,
              selectedCategory === category &&
                styles.activeFilter,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === category &&
                  styles.activeFilterText,
              ]}
            >
              {category}
            </Text>
          </Pressable>
        ))}
      </View>

      {filteredItems.map((item) => (
        <DishCard
          key={item.id}
          item={item}
          onPress={() =>
            router.push({
              pathname: '/dish/[id]',
              params: { id: item.id },
            })
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: 20,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  filter: {
    paddingHorizontal: 16,
    minHeight: 48,
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  activeFilter: {
    backgroundColor: colors.primary,
  },
  filterText: {
    fontSize: 16,
    color: colors.primary,
  },
  activeFilterText: {
    color: colors.white,
  },
});