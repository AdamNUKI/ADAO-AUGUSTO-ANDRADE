
export interface Category {
  id: string;
  name: string;
}

export interface Service {
  id: string;
  categoryId: string;
  name: string;
  defaultPrice: number;
}

export interface Attendance {
  id: string;
  categoryId: string;
  serviceId: string;
  price: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  note?: string;
}

export interface AppData {
  categories: Category[];
  services: Service[];
  attendances: Attendance[];
}

export type View = 'dashboard' | 'register' | 'history' | 'services' | 'settings';
