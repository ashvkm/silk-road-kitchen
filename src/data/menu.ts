export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  prepTime: number;
  description: string;
  ingredients: string;
  image: number;
};

export const categories = [
  'All',
  'Main dishes',
  'Starters',
  'Salads',
  'Drinks',
];

export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Plov',
    category: 'Main dishes',
    price: 35000,
    prepTime: 40,
    description: 'Traditional Uzbek rice dish with tender lamb and carrots.',
    ingredients: 'Rice, lamb, carrots, onions, oil, spices',
    image: require('../../assets/images/plov.jpeg'),
  },
  {
    id: '2',
    name: 'Manti',
    category: 'Main dishes',
    price: 30000,
    prepTime: 30,
    description: 'Steamed dumplings filled with juicy meat and onions.',
    ingredients: 'Flour, beef, onions, salt, pepper',
    image: require('../../assets/images/manti.jpeg'),
  },
  {
    id: '3',
    name: 'Lagman',
    category: 'Main dishes',
    price: 32000,
    prepTime: 25,
    description: 'Traditional noodles served with meat and vegetables.',
    ingredients: 'Noodles, beef, peppers, tomatoes, onions',
    image: require('../../assets/images/lagman.jpeg'),
  },
  {
    id: '4',
    name: 'Samsa',
    category: 'Starters',
    price: 12000,
    prepTime: 20,
    description: 'Golden baked pastry filled with seasoned meat.',
    ingredients: 'Flour, lamb, onions, butter, spices',
    image: require('../../assets/images/samsa.jpeg'),
  },
  {
    id: '5',
    name: 'Achichuk salad',
    category: 'Salads',
    price: 15000,
    prepTime: 10,
    description: 'Fresh Uzbek salad with sliced tomatoes and onions.',
    ingredients: 'Tomatoes, onions, salt, black pepper',
    image: require('../../assets/images/salad.jpeg'),
  },
  {
    id: '6',
    name: 'Green tea',
    category: 'Drinks',
    price: 8000,
    prepTime: 5,
    description: 'Traditional hot green tea served in a teapot.',
    ingredients: 'Green tea leaves, water',
    image: require('../../assets/images/tea.jpeg'),
  },
];

export function formatPrice(price: number) {
  return price.toLocaleString('en-US') + ' UZS';
}