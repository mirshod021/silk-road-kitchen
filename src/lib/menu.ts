export type Category = 'Mains' | 'Salads' | 'Drinks';
export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  price: number;
  prepTime: number;
  description: string;
};
export const menu: MenuItem[] = [
  {
    id: 'plov',
    name: 'Plov',
    category: 'Mains',
    price: 45000,
    prepTime: 60,
    description: 'Traditional Uzbek rice with carrots, tender beef and fragrant spices.',
  },
  {
    id: 'salad',
    name: 'Achichuk salad',
    category: 'Salads',
    price: 15000,
    prepTime: 10,
    description: 'Fresh tomatoes, thinly sliced onion and herbs.',
  },
  {
    id: 'tea',
    name: 'Green tea',
    category: 'Drinks',
    price: 8000,
    prepTime: 5,
    description: 'Fragrant green tea served in a traditional piala.',
  },
];
export function getMenuItem(id: string) {
  return menu.find((item) => item.id === id);
}
