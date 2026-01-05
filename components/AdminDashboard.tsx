
import React, { useState, useEffect } from 'react';
import { Booking, BookingStatus, ServiceItem, ServicePersonnel, UserRole } from '../types';
import { UNITS, GST_RATES } from '../constants';
import { generateSalesInsights } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AdminDashboardProps {
  bookings: Booking[];
  items: ServiceItem[];
  personnel: ServicePersonnel[];
  onUpdateBooking: (bookingId: string, updates: Partial<Booking>) => void;
  onAddItem: (item: ServiceItem) => void;
  onAddPersonnel: (person: ServicePersonnel) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ bookings, items, personnel, onUpdateBooking, onAddItem, onAddPersonnel }) => {
  const [activeTab, setActiveTab] = useState<'bookings' | 'billing' | 'reports' | 'inventory' | 'staff'>('bookings');
  const [insight, setInsight] = useState('Generating insights...');
  const [selectedBookingForBilling, setSelectedBookingForBilling] = useState<string | null>(null);

  // Billing Form state
  const [billingData, setBillingData] = useState({
    poNumber: '',
    gstNumber: '',
    selectedItems: [] as { itemId: string, quantity: number }[]
  });

  useEffect(() => {
    const fetchInsight = async () => {
      const summary = await generateSalesInsights(bookings);
      setInsight(summary);
    };
    if (activeTab === 'reports') fetchInsight();
  }, [activeTab, bookings]);

  const handleAssign = (bookingId: string, staffId: string) => {
    onUpdateBooking(bookingId, { 
      status: BookingStatus.ASSIGNED, 
      assignedPersonnelId: staffId,
      estimatedArrival: '1 hour'
    });
    alert(`Assigned to personnel. WhatsApp notification triggered!`);
  };

  const handleComplete = (bookingId: string) => {
    onUpdateBooking(bookingId, { status: BookingStatus.COMPLETED });
    alert("Service marked as Completed.");
  };

  const salesData = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 2780 },
    { name: 'May', sales: 1890 },
    { name: 'Jun', sales: 2390 },
  ];

  return (
    <div className="text-black">
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 border-b border-white">
        {['bookings', 'billing', 'reports', 'inventory', 'staff'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-4 py-2 rounded-t-lg border-x-2 border-t-2 border-white font-bold capitalize transition-all ${
              activeTab === tab ? 'bg-white text-black' : 'text-white hover:bg-blue-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <h3 className="text-white font-bold mb-4">Pending Requests</h3>
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white p-4 rounded-xl border-2 border-black">
              <div className="flex justify-between items-start border-b border-black pb-2 mb-2">
                <div>
                  <h4 className="font-bold">Customer: {booking.customerName} ({booking.customerPhone})</h4>
                  <p className="text-sm font-mono text-gray-600">ID: {booking.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === BookingStatus.PENDING ? 'bg-red-200' : 'bg-green-200'}`}>
                  {booking.status}
                </span>
              </div>
              <p className="text-sm mb-2"><strong>Type:</strong> {booking.serviceType}</p>
              <p className="text-sm mb-4"><strong>Address:</strong> {booking.address}</p>
              
              <div className="flex gap-2 flex-wrap">
                {booking.status === BookingStatus.PENDING && (
                  <>
                    <select 
                      className="p-2 border border-black rounded text-sm bg-gray-50"
                      onChange={(e) => handleAssign(booking.id, e.target.value)}
                    >
                      <option value="">Assign Personnel...</option>
                      {personnel.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                  </>
                )}
                {booking.status === BookingStatus.ASSIGNED && (
                  <button 
                    onClick={() => handleComplete(booking.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded font-bold text-sm"
                  >
                    Mark Completed
                  </button>
                )}
                <button 
                  onClick={() => {
                    setSelectedBookingForBilling(booking.id);
                    setActiveTab('billing');
                  }}
                  className="bg-blue-700 text-white px-4 py-2 rounded font-bold text-sm"
                >
                  Generate Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'billing' && (
        <div className="bg-white p-6 rounded-xl border-2 border-black space-y-6">
          <h3 className="text-xl font-bold">Billing & Invoice Management</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold">Select Booking</label>
              <select 
                className="w-full p-2 border border-black rounded"
                value={selectedBookingForBilling || ''}
                onChange={e => setSelectedBookingForBilling(e.target.value)}
              >
                <option value="">Select a customer...</option>
                {bookings.map(b => <option key={b.id} value={b.id}>{b.customerName} - {b.id}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold">PO Number</label>
              <input 
                className="w-full p-2 border border-black rounded" 
                placeholder="Enter PO Ref"
                value={billingData.poNumber}
                onChange={e => setBillingData({...billingData, poNumber: e.target.value})}
              />
            </div>
          </div>

          <div className="border-t border-black pt-4">
            <h4 className="font-bold mb-2">Service Items</h4>
            <div className="space-y-2">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between p-2 border border-dashed border-gray-400">
                  <span>{item.name} ({item.unit}) - ₹{item.price} + {item.gstRate}% GST</span>
                  <div className="flex gap-2">
                    <input 
                      type="number" 
                      placeholder="Qty" 
                      className="w-16 p-1 border border-black text-sm"
                      onChange={(e) => {
                        const qty = parseInt(e.target.value);
                        setBillingData(prev => ({
                          ...prev,
                          selectedItems: qty > 0 
                            ? [...prev.selectedItems.filter(i => i.itemId !== item.id), { itemId: item.id, quantity: qty }]
                            : prev.selectedItems.filter(i => i.itemId !== item.id)
                        }));
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full bg-black text-white py-3 rounded-lg font-bold" onClick={() => alert("Invoice Generated & PDF Downloaded (Simulated)")}>
            Download Invoice (Excel/PDF)
          </button>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border-2 border-black text-center">
              <p className="text-xs font-bold">Today's Sales</p>
              <p className="text-xl font-black">₹12,450</p>
            </div>
            <div className="bg-white p-4 rounded-xl border-2 border-black text-center">
              <p className="text-xs font-bold">Monthly GST</p>
              <p className="text-xl font-black">₹2,241</p>
            </div>
            <div className="bg-white p-4 rounded-xl border-2 border-black text-center">
              <p className="text-xs font-bold">Pending Services</p>
              <p className="text-xl font-black">{bookings.filter(b => b.status === BookingStatus.PENDING).length}</p>
            </div>
            <div className="bg-white p-4 rounded-xl border-2 border-black text-center">
              <p className="text-xs font-bold">Total Customers</p>
              <p className="text-xl font-black">154</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border-2 border-black h-80">
            <h4 className="font-bold mb-4">Sales Report</h4>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="sales" fill="#1e40af" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl border-2 border-black">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <span className="text-xl">✨</span> AI Business Insights
            </h4>
            <div className="bg-blue-50 p-4 rounded border border-blue-200 text-sm italic whitespace-pre-wrap">
              {insight}
            </div>
          </div>

          <div className="flex gap-4">
             <button className="flex-1 bg-white border-2 border-black p-4 rounded-xl font-bold" onClick={() => alert("GST Return Exported")}>
               📥 Export GST Data
             </button>
             <button className="flex-1 bg-white border-2 border-black p-4 rounded-xl font-bold" onClick={() => alert("Sales Report Exported")}>
               📥 Export Sales Report
             </button>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="bg-white p-6 rounded-xl border-2 border-black space-y-4">
           <h3 className="font-bold">Item Management</h3>
           <div className="grid grid-cols-2 gap-4 mb-4">
             <input id="item-name" placeholder="Item Name" className="p-2 border border-black rounded" />
             <input id="item-price" type="number" placeholder="Price" className="p-2 border border-black rounded" />
             <select id="item-unit" className="p-2 border border-black rounded">
               {UNITS.map(u => <option key={u}>{u}</option>)}
             </select>
             <select id="item-gst" className="p-2 border border-black rounded">
               {GST_RATES.map(r => <option key={r}>{r}% GST</option>)}
             </select>
           </div>
           <button 
            className="w-full bg-blue-700 text-white py-2 rounded font-bold"
            onClick={() => {
              const name = (document.getElementById('item-name') as HTMLInputElement).value;
              const price = parseFloat((document.getElementById('item-price') as HTMLInputElement).value);
              const unit = (document.getElementById('item-unit') as HTMLSelectElement).value as any;
              const gst = parseInt((document.getElementById('item-gst') as HTMLSelectElement).value);
              if (name && price) {
                onAddItem({ id: Date.now().toString(), name, price, unit, gstRate: gst });
                alert("Item added successfully");
              }
            }}
           >
             Add Item to Master
           </button>

           <div className="mt-6 border-t border-black pt-4">
             <h4 className="font-bold mb-2">Item Master List</h4>
             <div className="max-h-60 overflow-y-auto">
               {items.map(item => (
                 <div key={item.id} className="flex justify-between p-2 border-b">
                   <span>{item.name}</span>
                   <span className="font-bold">₹{item.price} / {item.unit}</span>
                 </div>
               ))}
             </div>
           </div>
        </div>
      )}

      {activeTab === 'staff' && (
        <div className="bg-white p-6 rounded-xl border-2 border-black space-y-4">
           <h3 className="font-bold">Service Personnel Management</h3>
           <div className="flex gap-2">
             <input id="staff-name" placeholder="Name" className="flex-1 p-2 border border-black rounded" />
             <input id="staff-contact" placeholder="Mobile" className="flex-1 p-2 border border-black rounded" />
             <button 
              className="bg-blue-700 text-white px-4 py-2 rounded font-bold"
              onClick={() => {
                const name = (document.getElementById('staff-name') as HTMLInputElement).value;
                const contact = (document.getElementById('staff-contact') as HTMLInputElement).value;
                if (name && contact) {
                  onAddPersonnel({ id: Date.now().toString(), name, contact });
                  alert("Personnel added");
                }
              }}
             >
               Add
             </button>
           </div>
           
           <div className="space-y-2 mt-4">
             {personnel.map(p => (
               <div key={p.id} className="p-3 bg-gray-50 border border-black rounded flex justify-between">
                 <div>
                   <p className="font-bold">{p.name}</p>
                   <p className="text-sm">{p.contact}</p>
                 </div>
                 <button className="text-red-600 font-bold text-xs">Remove</button>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );
};
