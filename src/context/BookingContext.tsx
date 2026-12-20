import React, {
  createContext, useContext, useEffect, useState
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { menuItems } from '../data/menu';

export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

export type Draft = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableId: number;
};

export type Booking = Draft & {
  id: string;
  status: 'confirmed' | 'cancelled';
  items: OrderItem[];
  total: number;
  cookingStartTime: string;
};

const tables = [
  { number: 1, seats: 2 },
  { number: 2, seats: 4 },
  { number: 3, seats: 4 },
  { number: 4, seats: 6 },
  { number: 5, seats: 8 },
];

export function arrival(date: string, time: string) {
  return new Date(`${date}T${time}:00`);
}

export function findTable(
  date: string,
  time: string,
  guests: number,
  bookings: Booking[]
) {
  const start = arrival(date, time).getTime();
  const duration = 2 * 60 * 60 * 1000;

  return tables.find(table => {
    if (table.seats < guests) return false;

    // Simulated existing reservation for table 5.
    const busyTime = arrival(date, '18:00').getTime();

    if (
      table.number === 5 &&
      Math.abs(start - busyTime) < duration
    ) return false;

    return !bookings.some(booking =>
      booking.status === 'confirmed' &&
      booking.tableId === table.number &&
      Math.abs(
        arrival(booking.date, booking.time).getTime() - start
      ) < duration
    );
  });
}

type ContextType = {
  ready: boolean;
  bookings: Booking[];
  draft: Draft | null;
  items: OrderItem[];
  setDraft: (draft: Draft) => void;
  changeQuantity: (id: string, change: number) => void;
  confirm: () => Promise<Booking | null>;
  cancel: (id: string) => Promise<void>;
};

const Context = createContext<ContextType | null>(null);

export function BookingProvider({
  children
}: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [draft, updateDraft] = useState<Draft | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('bookings')
      .then(value => {
        if (value) setBookings(JSON.parse(value));
        setReady(true);
      })
      .catch(console.error);
  }, []);

  function setDraft(value: Draft) {
    updateDraft(value);
    setItems([]);
  }

  function changeQuantity(id: string, change: number) {
    setItems(old => {
      const existing = old.find(i => i.menuItemId === id);
      const quantity = (existing?.quantity ?? 0) + change;

      return [
        ...old.filter(i => i.menuItemId !== id),
        ...(quantity > 0
          ? [{ menuItemId: id, quantity }]
          : []),
      ];
    });
  }

  async function save(value: Booking[]) {
    await AsyncStorage.setItem('bookings', JSON.stringify(value));
    setBookings(value);
  }

  async function confirm() {
    if (!draft || !ready) return null;

    const start = arrival(draft.date, draft.time);

    if (start.getTime() <= Date.now()) return null;

    if (
      items.length &&
      start.getTime() - Date.now() < 7200000
    ) return null;

    const table = findTable(
      draft.date, draft.time, draft.guests, bookings
    );

    if (!table) return null;

    const total = items.reduce((sum, item) => {
      const dish = menuItems.find(d => d.id === item.menuItemId);
      return sum + (dish?.price ?? 0) * item.quantity;
    }, 0);

    const longest = Math.max(0, ...items.map(item =>
      menuItems.find(d => d.id === item.menuItemId)?.prepTime ?? 0
    ));

    const booking: Booking = {
      ...draft,
      tableId: table.number,
      id: `SRK-${Date.now()}`,
      status: 'confirmed',
      items,
      total,
      cookingStartTime: new Date(
        start.getTime() - longest * 60000
      ).toISOString(),
    };

    await save([...bookings, booking]);
    updateDraft(null);
    setItems([]);
    return booking;
  }

  async function cancel(id: string) {
    await save(bookings.map(booking =>
      booking.id === id
        ? { ...booking, status: 'cancelled' }
        : booking
    ));
  }

  return (
    <Context.Provider value={{
      ready, bookings, draft, items, setDraft,
      changeQuantity, confirm, cancel
    }}>
      {children}
    </Context.Provider>
  );
}

export function useBooking() {
  const context = useContext(Context);
  if (!context) throw new Error('BookingProvider missing');
  return context;
}
