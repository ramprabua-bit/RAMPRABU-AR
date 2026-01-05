
export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN'
}

export enum BookingStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export interface ServiceItem {
  id: string;
  name: string;
  unit: 'Nos' | 'Kg' | 'Meter' | 'Piece' | 'Litre';
  price: number;
  gstRate: number;
}

export interface ServicePersonnel {
  id: string;
  name: string;
  contact: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerWhatsApp: string;
  customerEmail: string;
  address: string;
  serviceType: string;
  poNumber?: string;
  gstNumber?: string;
  status: BookingStatus;
  assignedPersonnelId?: string;
  estimatedArrival?: string;
  items?: { itemId: string; quantity: number }[];
  totalAmount?: number;
  feedback?: string;
  rating?: number;
  createdAt: string;
}

export interface User {
  id: string;
  phone: string;
  role: UserRole;
  name?: string;
}
