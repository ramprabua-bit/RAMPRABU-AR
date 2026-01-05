
import React, { useState } from 'react';
import { ADMIN_IDS } from '../constants';
import { UserRole, User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [role, setRole] = useState<UserRole>(UserRole.CUSTOMER);

  const handleSendOtp = () => {
    if (phone.length === 10) {
      setStep('otp');
      // Simulate SMS notification
      console.log("OTP Sent to", phone, ": 1234");
    } else {
      alert("Please enter a valid 10-digit mobile number.");
    }
  };

  const handleVerifyOtp = () => {
    if (otp === '1234' || phone === '7448309000') { // Mock bypass for test credentials
      const isAdmin = ADMIN_IDS.includes(phone);
      onLogin({
        id: phone,
        phone,
        role: isAdmin ? UserRole.ADMIN : UserRole.CUSTOMER,
        name: isAdmin ? "Admin User" : "Customer"
      });
    } else {
      alert("Invalid OTP. Try 1234 for testing.");
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 py-10">
      <div className="flex gap-4 mb-4">
        <button 
          onClick={() => setRole(UserRole.CUSTOMER)}
          className={`px-6 py-2 rounded-full border-2 border-white font-bold transition-all ${role === UserRole.CUSTOMER ? 'bg-white text-black' : 'bg-transparent text-black'}`}
        >
          Customer
        </button>
        <button 
          onClick={() => setRole(UserRole.ADMIN)}
          className={`px-6 py-2 rounded-full border-2 border-white font-bold transition-all ${role === UserRole.ADMIN ? 'bg-white text-black' : 'bg-transparent text-black'}`}
        >
          Admin
        </button>
      </div>

      <div className="w-full max-w-sm bg-white p-6 rounded-xl border-2 border-black">
        <h3 className="text-black text-xl font-bold mb-4">
          {step === 'phone' ? `Welcome ${role}` : 'Enter OTP'}
        </h3>
        
        {step === 'phone' ? (
          <>
            <input 
              type="tel" 
              placeholder="Mobile Number"
              className="w-full p-3 border-2 border-black rounded mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={10}
            />
            <button 
              onClick={handleSendOtp}
              className="w-full bg-blue-700 text-white py-3 rounded-lg font-bold border-2 border-black hover:bg-blue-800 transition-colors"
            >
              Get OTP
            </button>
          </>
        ) : (
          <>
            <p className="text-sm text-gray-600 mb-2">We sent an OTP to {phone}</p>
            <input 
              type="text" 
              placeholder="4-digit OTP"
              className="w-full p-3 border-2 border-black rounded mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={4}
            />
            <button 
              onClick={handleVerifyOtp}
              className="w-full bg-blue-700 text-white py-3 rounded-lg font-bold border-2 border-black hover:bg-blue-800 transition-colors"
            >
              Verify & Login
            </button>
            <button 
              onClick={() => setStep('phone')}
              className="w-full mt-2 text-blue-700 font-bold text-sm underline"
            >
              Change Number
            </button>
          </>
        )}
      </div>
      
      <p className="text-black text-xs mt-4">
        Test with: 7448309000
      </p>
    </div>
  );
};
