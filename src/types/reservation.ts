export interface Reservation {
  id: string;
  surname: string;
  gender: 'male' | 'female' | 'other';
  phone: string;
  date: string;
  time: string;
  seats: string[];
  dishes: string[];
  guestCount: number;
  notes?: string;
  createdAt: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Seat {
  id: string;
  label: string;
  area: string;
  capacity: number;
  description: string;
}

export interface StaffAccount {
  id: string;
  phone: string;
  password: string;
  name: string;
  role: 'admin' | 'staff';
  createdAt: string;
}
