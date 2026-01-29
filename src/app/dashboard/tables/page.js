"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function TablePage() {
  const [tables, setTables] = useState([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    const res = await axios.get('/api/tables');
    setTables(res.data);
  };

  const generateTables = async () => {
    await axios.post('/api/tables', { count: Number(count) });
    fetchTables();
  };

  const toggleStatus = async (id, currentStatus) => {
    await axios.put('/api/tables', { id, isOccupied: !currentStatus });
    fetchTables();
  };

  return (
    <div className="min-h-screen bg-cream p-8">
      <h1 className="text-3xl font-serif text-maroon mb-6">Table Management</h1>
      
      <div className="flex gap-4 mb-8">
        <input 
          type="number" 
          placeholder="How many tables?" 
          className="p-2 border border-maroon rounded" 
          onChange={(e) => setCount(e.target.value)}
        />
        <button onClick={generateTables} className="bg-maroon text-gold px-6 py-2 rounded font-bold">Set Tables</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {tables.map((table) => (
          <div key={table._id} className="flex flex-col items-center bg-white p-4 rounded shadow border border-gray-200">
            <div 
              onClick={() => toggleStatus(table._id, table.isOccupied)}
              className={`w-24 h-24 rounded-full flex items-center justify-center cursor-pointer mb-4 transition-colors duration-300 border-4 ${table.isOccupied ? 'bg-maroon border-maroon text-white' : 'bg-green-100 border-green-500 text-green-700'}`}
            >
              <span className="text-2xl font-bold">{table.tableNumber}</span>
            </div>
            <p className="font-bold mb-2">{table.isOccupied ? 'Occupied' : 'Empty'}</p>
            <div className="text-center">
              <p className="text-xs mb-1">Scan QR for Menu:</p>
              <img src={table.qrCode} alt="QR" className="w-20 h-20 mx-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}