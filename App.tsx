
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { CustomerDashboard } from './components/CustomerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { User, UserRole, Booking, BookingStatus, ServiceItem, ServicePersonnel } from './types';

// Mock Initial Data
const INITIAL_ITEMS: ServiceItem[] = [
  { id: '1', name: 'General Service', unit: 'Nos', price: 650, gstRate: 18 },
  { id: '2', name: 'Gas Refill (R32)', unit: 'Kg', price: 2500, gstRate: 18 },
  { id: '3', name: 'Copper Pipe', unit: 'Meter', price: 850, gstRate: 12 },
  { id: '4', name: 'Water Wash', unit: 'Nos', price: 450, gstRate: 18 },
];

const INITIAL_PERSONNEL: ServicePersonnel[] = [
  { id: 's1', name: 'Ravi Kumar', contact: '9845123456' },
  { id: 's2', name: 'Mohamed Ali', contact: '9845123457' },
];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [items, setItems] = useState<ServiceItem[]>(INITIAL_ITEMS);
  const [personnel, setPersonnel] = useState<ServicePersonnel[]>(INITIAL_PERSONNEL);

  // Persistence check (optional for demo)
  useEffect(() => {
    const savedBookings = localStorage.getItem('sri_vel_bookings');
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    if (bookings.length > 0) {
      localStorage.setItem('sri_vel_bookings', JSON.stringify(bookings));
    }
  }, [bookings]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleNewBooking = (data: Partial<Booking>) => {
    const newBooking: Booking = {
      id: `BOOK-${Date.now()}`,
      customerId: currentUser?.id || 'anon',
      customerName: data.customerName || 'Anonymous',
      customerPhone: data.customerPhone || '0000000000',
      customerWhatsApp: data.customerWhatsApp || '0000000000',
      customerEmail: data.customerEmail || '',
      address: data.address || '',
      serviceType: data.serviceType || 'General Service',
      status: BookingStatus.PENDING,
      createdAt: new Date().toISOString(),
    };
    setBookings([newBooking, ...bookings]);
    
    // Notification simulation
    console.log(`WhatsApp Alert to 7448309000: New booking from ${newBooking.customerName}`);
  };

  const handleUpdateBooking = (bookingId: string, updates: Partial<Booking>) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, ...updates } : b));
  };

  const handleFeedback = (bookingId: string, feedback: string, rating: number) => {
    handleUpdateBooking(bookingId, { feedback, rating });
  };

  return (
    <Layout 
      title={currentUser ? `${currentUser.role} PORTAL` : "USER AUTHENTICATION"} 
      onLogout={currentUser ? handleLogout : undefined}
    >
      {!currentUser ? (
        <Auth onLogin={handleLogin} />
      ) : currentUser.role === UserRole.ADMIN ? (
        <AdminDashboard 
          bookings={bookings} 
          items={items} 
          personnel={personnel}
          onUpdateBooking={handleUpdateBooking}
          onAddItem={(item) => setItems([...items, item])}
          onAddPersonnel={(p) => setPersonnel([...personnel, p])}
        />
      ) : (
        <CustomerDashboard 
          user={currentUser} 
          bookings={bookings} 
          onNewBooking={handleNewBooking}
          onFeedback={handleFeedback}
        />
      )}
    </Layout>
  );
};

export default App;
