"use client";
import { useRouter } from 'next/navigation';
import { Utensils, Grid, Receipt } from 'lucide-react';

export default function Dashboard() {
  const router = useRouter();

  const Card = ({ title, icon: Icon, path }) => (
    <div onClick={() => router.push(path)} className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-maroon cursor-pointer hover:scale-105 transition transform group">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-serif font-bold text-maroon">{title}</h2>
        <Icon className="text-gold h-8 w-8 group-hover:text-maroon transition" />
      </div>
      <p className="text-sm text-gray-500 mt-2">Manage {title.toLowerCase()} settings</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream p-10">
      <h1 className="text-4xl font-serif font-bold text-maroon mb-10 border-b-2 border-gold inline-block pb-2">
        Admin Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card title="Menu" icon={Utensils} path="/dashboard/menu" />
        <Card title="Table Details" icon={Grid} path="/dashboard/tables" />
        <Card title="Order Bill" icon={Receipt} path="/dashboard/bills" />
      </div>
    </div>
  );
}