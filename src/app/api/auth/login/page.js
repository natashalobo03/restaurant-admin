"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Login() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/login', { phone, otp });
      router.push('/dashboard');
    } catch (err) {
      alert('Login Failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-maroon">
      <div className="bg-cream p-8 rounded-lg shadow-xl border border-gold w-96 text-center">
        <h1 className="font-serif text-3xl mb-2 text-maroon">Admin Login</h1>
        <p className="text-xs text-gray-500 mb-6">Enter phone and OTP (dummy: 1234)</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <input placeholder="Phone Number" className="w-full p-2 border border-maroon rounded" onChange={e => setPhone(e.target.value)} />
          <input placeholder="OTP" className="w-full p-2 border border-maroon rounded" onChange={e => setOtp(e.target.value)} />
          <button type="submit" className="w-full bg-maroon text-gold font-bold py-2 rounded hover:bg-red-900 transition">LOGIN</button>
        </form>
      </div>
    </div>
  );
}