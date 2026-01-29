"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', phone: '', restaurantName: '', address: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/auth/register', formData);
    router.push('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070')] bg-cover bg-center">
      <div className="absolute inset-0 bg-maroon/80"></div>
      <div className="relative z-10 bg-cream p-8 rounded-lg shadow-2xl border-2 border-gold w-96 text-center">
        <h1 className="font-serif text-3xl font-bold mb-6 text-maroon">Partner Registration</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input placeholder="Admin Name" className="w-full p-2 border border-maroon rounded" onChange={e => setFormData({...formData, name: e.target.value})} />
          <input placeholder="Phone Number" className="w-full p-2 border border-maroon rounded" onChange={e => setFormData({...formData, phone: e.target.value})} />
          <input placeholder="Restaurant Name" className="w-full p-2 border border-maroon rounded" onChange={e => setFormData({...formData, restaurantName: e.target.value})} />
          <input placeholder="Address" className="w-full p-2 border border-maroon rounded" onChange={e => setFormData({...formData, address: e.target.value})} />
          <button type="submit" className="w-full bg-maroon text-gold font-bold py-2 rounded hover:bg-red-900 transition border border-gold">
            REGISTER
          </button>
        </form>
        <p className="mt-4 text-sm cursor-pointer" onClick={() => router.push('/login')}>Already registered? Login</p>
      </div>
    </div>
  );
}