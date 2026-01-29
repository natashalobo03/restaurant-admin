"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

// Dummy data seed if empty
const dummyItems = [
  { name: "Gold Steak", price: 45, category: "Main", description: "Premium wagyu with gold leaf", image: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=500" },
  { name: "Cream Pasta", price: 22, category: "Main", description: "Soft cream sauce with truffle", image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500" },
  { name: "Royal Wine", price: 120, category: "Drinks", description: "Aged 15 years", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500" },
];

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await axios.get('/api/menu');
    if (res.data.length === 0) {
        // Seed dummy data purely for frontend demo if DB is empty
        for(let d of dummyItems) await axios.post('/api/menu', d);
        fetchItems(); // refresh
    } else {
        setItems(res.data);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put('/api/menu', { ...form, _id: editId });
    } else {
      await axios.post('/api/menu', form);
    }
    setForm({ name: '', price: '', description: '', image: '' });
    setEditId(null);
    fetchItems();
  };

  const handleDelete = async (id) => {
    await axios.delete('/api/menu', { data: { id } });
    fetchItems();
  };

  return (
    <div className="min-h-screen bg-cream p-8">
      <h1 className="text-3xl font-serif text-maroon mb-6">Menu Management</h1>
      
      {/* Form */}
      <div className="bg-white p-6 rounded shadow border-t-4 border-gold mb-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <input className="p-2 border rounded" placeholder="Item Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
          <input className="p-2 border rounded" placeholder="Price" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
          <input className="p-2 border rounded" placeholder="Image URL" value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
          <input className="p-2 border rounded" placeholder="Description" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          <button className="col-span-2 bg-maroon text-gold font-bold py-2 rounded">{editId ? 'Update Item' : 'Add Item'}</button>
        </form>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item._id} className="bg-white rounded-lg shadow-md overflow-hidden relative group">
            <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-maroon text-xl">{item.name}</h3>
                <span className="text-gold font-bold text-lg">${item.price}</span>
              </div>
              <p className="text-gray-500 text-sm mt-1">{item.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => { setForm(item); setEditId(item._id); }} className="bg-gray-200 px-3 py-1 rounded text-sm">Edit</button>
                <button onClick={() => handleDelete(item._id)} className="bg-maroon text-white px-3 py-1 rounded text-sm">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}