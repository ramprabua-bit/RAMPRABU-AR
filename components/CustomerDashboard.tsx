
import React, { useState } from 'react';
import { Booking, BookingStatus, User } from '../types';
import { CONTACT_NUMBER, UPI_ID } from '../constants';

interface CustomerDashboardProps {
  user: User;
  bookings: Booking[];
  onNewBooking: (data: Partial<Booking>) => void;
  onFeedback: (bookingId: string, feedback: string, rating: number) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ user, bookings, onNewBooking, onFeedback }) => {
  const [view, setView] = useState<'home' | 'book' | 'my-bookings'>('home');
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    address: '',
    serviceType: 'General Service'
  });

  const [feedbackState, setFeedbackState] = useState({ bookingId: '', text: '', rating: 5 });

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    onNewBooking({
      ...form,
      customerPhone: user.id,
      customerName: form.name,
      customerWhatsApp: form.whatsapp,
      customerEmail: form.email,
    });
    alert("Booking Successful! Admin will be notified via WhatsApp.");
    setView('my-bookings');
  };

  const handleFeedbackSubmit = () => {
    onFeedback(feedbackState.bookingId, feedbackState.text, feedbackState.rating);
    setFeedbackState({ bookingId: '', text: '', rating: 5 });
    alert("Thank you for your feedback!");
  };

  return (
    <div className="text-black">
      <nav className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button onClick={() => setView('home')} className={`px-4 py-2 rounded-lg border-2 border-white font-bold whitespace-nowrap ${view === 'home' ? 'bg-white' : ''}`}>Home</button>
        <button onClick={() => setView('book')} className={`px-4 py-2 rounded-lg border-2 border-white font-bold whitespace-nowrap ${view === 'book' ? 'bg-white' : ''}`}>Book Service</button>
        <button onClick={() => setView('my-bookings')} className={`px-4 py-2 rounded-lg border-2 border-white font-bold whitespace-nowrap ${view === 'my-bookings' ? 'bg-white' : ''}`}>My Bookings</button>
      </nav>

      {view === 'home' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border-2 border-black shadow-lg">
            <h3 className="text-2xl font-black mb-2">Beat the Heat!</h3>
            <p className="mb-4">Professional AC installation, repair, and maintenance at your doorstep.</p>
            <button onClick={() => setView('book')} className="bg-blue-700 text-white px-6 py-3 rounded-xl font-bold border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">Book Now</button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <a href={`tel:${CONTACT_NUMBER}`} className="bg-green-500 p-4 rounded-xl border-2 border-black font-bold flex flex-col items-center gap-2 hover:translate-y-[-2px] transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <span>📞 Call Us</span>
            </a>
            <a href={`https://wa.me/${CONTACT_NUMBER}`} target="_blank" className="bg-green-400 p-4 rounded-xl border-2 border-black font-bold flex flex-col items-center gap-2 hover:translate-y-[-2px] transition-transform shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <span>💬 WhatsApp</span>
            </a>
          </div>

          <div className="bg-white p-4 rounded-xl border-2 border-black">
            <h4 className="font-bold mb-2">Payment Methods Supported:</h4>
            <div className="flex gap-3 text-2xl flex-wrap">
              <span title="Google Pay">🏦 GPay</span>
              <span title="PhonePe">📱 PhonePe</span>
              <span title="UPI">💳 UPI</span>
              <span title="Cash">💵 Cash</span>
              <span title="Cards">🏧 Cards</span>
            </div>
            <p className="text-sm mt-2 font-mono">UPI ID: {UPI_ID}</p>
          </div>
        </div>
      )}

      {view === 'book' && (
        <form onSubmit={handleSubmitBooking} className="bg-white p-6 rounded-xl border-2 border-black space-y-4">
          <h3 className="text-xl font-bold border-b-2 border-black pb-2 mb-4">Service Request Form</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input required placeholder="Name" className="p-2 border-2 border-black rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input required type="email" placeholder="Email ID" className="p-2 border-2 border-black rounded" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            <input required placeholder="WhatsApp Number" className="p-2 border-2 border-black rounded" value={form.whatsapp} onChange={e => setForm({...form, whatsapp: e.target.value})} />
            <select className="p-2 border-2 border-black rounded bg-white" value={form.serviceType} onChange={e => setForm({...form, serviceType: e.target.value})}>
              <option>General Service</option>
              <option>Wet Wash</option>
              <option>Gas Refill</option>
              <option>Repair / Installation</option>
            </select>
          </div>
          <textarea required placeholder="Installation Address" className="w-full p-2 border-2 border-black rounded h-24" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
          <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded-lg font-bold border-2 border-black">Submit Booking</button>
        </form>
      )}

      {view === 'my-bookings' && (
        <div className="space-y-4">
          {bookings.filter(b => b.customerPhone === user.id).length === 0 ? (
            <div className="bg-white p-6 rounded-xl border-2 border-black text-center">
              <p>No bookings found.</p>
            </div>
          ) : (
            bookings.filter(b => b.customerPhone === user.id).map(booking => (
              <div key={booking.id} className="bg-white p-4 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-lg">#{booking.id.slice(-6)} - {booking.serviceType}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border border-black ${
                    booking.status === BookingStatus.COMPLETED ? 'bg-green-200' : 'bg-yellow-200'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <p className="text-sm mb-2">{booking.address}</p>
                
                {booking.assignedPersonnelId && (
                  <div className="bg-blue-50 p-3 rounded border border-blue-200 mb-3">
                    <p className="font-bold text-sm">Service Person Assigned:</p>
                    <p className="text-sm">Name: John Doe (Mock)</p>
                    <p className="text-sm">Phone: 9876543210</p>
                    <p className="text-sm">ETA: {booking.estimatedArrival || '30 mins'}</p>
                    <div className="mt-2 text-xs text-blue-600 underline cursor-pointer">Live Tracking: [Map Placeholder]</div>
                  </div>
                )}

                {booking.status === BookingStatus.COMPLETED && !booking.feedback && (
                  <button 
                    onClick={() => setFeedbackState({ ...feedbackState, bookingId: booking.id })}
                    className="w-full bg-black text-white py-2 rounded font-bold text-sm"
                  >
                    Provide Feedback
                  </button>
                )}

                {feedbackState.bookingId === booking.id && (
                  <div className="mt-4 p-4 border-t border-black space-y-3">
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map(star => (
                        <button key={star} onClick={() => setFeedbackState({...feedbackState, rating: star})} className={`text-2xl ${feedbackState.rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}>★</button>
                      ))}
                    </div>
                    <textarea 
                      className="w-full p-2 border border-black rounded"
                      placeholder="Your feedback..."
                      value={feedbackState.text}
                      onChange={e => setFeedbackState({...feedbackState, text: e.target.value})}
                    />
                    <button onClick={handleFeedbackSubmit} className="bg-green-600 text-white px-4 py-2 rounded font-bold">Submit</button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
