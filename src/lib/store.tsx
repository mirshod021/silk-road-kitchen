import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { readBookings, type Slot, type Booking, type Cart } from './domain';
import { colors } from './theme';

const storageKey = 'silk-road-kitchen.bookings.v1';
type Store = {
  selected: Slot | null;
  setSelected: (slot: Slot | null) => void;
  bookings: Booking[];
  saveBookings: (next: Booking[]) => Promise<boolean>;
  cart: Cart;
  setQuantity: (id: string, qty: number) => void;
  addDish: (id: string, qty: number) => void;
  clearCart: () => void;
};
const Context = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [selected, setSelected] = useState<Slot | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [cart, setCart] = useState<Cart>({});
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState('');
  const readFailed = useRef(false);
  const writing = useRef(false);

  // Hydrate first; the empty initial list must never overwrite existing history.
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (!active) return;
        setBookings(readBookings(raw));
      })
      .catch(() => {
        if (active) {
          readFailed.current = true;
          setStorageError('Saved bookings could not be loaded. Restart the app to retry.');
        }
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Only show success once the reservation or cancellation really reached storage.
  async function saveBookings(next: Booking[]) {
    if (!ready || readFailed.current || writing.current) return false;
    writing.current = true;
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(next));
      setBookings(next);
      return true;
    } catch {
      return false;
    } finally {
      writing.current = false;
    }
  }
  const setQuantity = (id: string, qty: number) =>
    setCart((c) => {
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = Math.min(99, qty);
      return next;
    });
  const addDish = (id: string, qty: number) =>
    setCart((c) => ({ ...c, [id]: Math.min(99, (c[id] || 0) + qty) }));
  const clearCart = () => setCart({});
  if (!ready)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: 'center',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <ActivityIndicator color={colors.green} />
        <Text style={{ color: colors.green }}>Loading bookings…</Text>
      </View>
    );
  if (readFailed.current)
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          justifyContent: 'center',
          padding: 28,
        }}
      >
        <Text style={{ color: colors.danger, fontSize: 18, textAlign: 'center' }}>
          {storageError}
        </Text>
      </View>
    );
  return (
    <Context.Provider
      value={{
        selected,
        setSelected,
        bookings,
        saveBookings,
        cart,
        setQuantity,
        addDish,
        clearCart,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw new Error('Missing StoreProvider');
  return value;
}
