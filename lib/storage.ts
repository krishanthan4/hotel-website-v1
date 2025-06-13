export interface Booking {
  id: string;
  type: 'room' | 'package';
  name: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms?: number;
  price: string;
  specialRequests?: string;
  guestInfo: {
    name: string;
    email: string;
    phone: string;
  };
  createdAt: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  service: string;
  message: string;
  createdAt: string;
  status: 'new' | 'read' | 'replied';
}

export const storageKeys = {
  bookings: 'azure-bay-bookings',
  contacts: 'azure-bay-contacts',
  preferences: 'azure-bay-preferences'
};

export const getStorageItem = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return [];
  
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

export const setStorageItem = <T>(key: string, value: T[]): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

export const addBooking = (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
  const newBooking: Booking = {
    ...booking,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  
  const bookings = getStorageItem<Booking>(storageKeys.bookings);
  bookings.push(newBooking);
  setStorageItem(storageKeys.bookings, bookings);
  
  return newBooking;
};

export const addContactMessage = (message: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): ContactMessage => {
  const newMessage: ContactMessage = {
    ...message,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    status: 'new'
  };
  
  const messages = getStorageItem<ContactMessage>(storageKeys.contacts);
  messages.push(newMessage);
  setStorageItem(storageKeys.contacts, messages);
  
  return newMessage;
};

export const getBookings = (): Booking[] => {
  return getStorageItem<Booking>(storageKeys.bookings);
};

export const getContactMessages = (): ContactMessage[] => {
  return getStorageItem<ContactMessage>(storageKeys.contacts);
};
