import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/lib/products';

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  size?: number | string;
}

interface CartStore {
  items: CartItem[];
  total: number;
  addItem: (product: Product, size?: number | string, quantity?: number) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      addItem: (product, size, quantity = 1) => {
        const currentItems = get().items;
        const existingItem = currentItems.find(
          (item) => item.id === product.id && item.size === size
        );

        if (existingItem) {
          set({
            items: currentItems.map((item) =>
              item.cartItemId === existingItem.cartItemId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
            total: get().total + product.price * quantity,
          });
        } else {
          set({
            items: [
              ...currentItems,
              {
                ...product,
                cartItemId: Math.random().toString(36).substring(7),
                quantity,
                size,
              },
            ],
            total: get().total + product.price * quantity,
          });
        }
      },
      removeItem: (cartItemId) => {
        const itemToRemove = get().items.find((i) => i.cartItemId === cartItemId);
        if (itemToRemove) {
          set({
            items: get().items.filter((i) => i.cartItemId !== cartItemId),
            total: get().total - itemToRemove.price * itemToRemove.quantity,
          });
        }
      },
      updateQuantity: (cartItemId, quantity) => {
        const item = get().items.find((i) => i.cartItemId === cartItemId);
        if (item) {
          const priceDiff = item.price * (quantity - item.quantity);
          set({
            items: get().items.map((i) =>
              i.cartItemId === cartItemId ? { ...i, quantity } : i
            ),
            total: get().total + priceDiff,
          });
        }
      },
      clearCart: () => set({ items: [], total: 0 }),
    }),
    {
      name: 'lon-cart-storage',
    }
  )
);
