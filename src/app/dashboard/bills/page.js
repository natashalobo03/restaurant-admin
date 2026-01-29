"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

// Mock Order Generator
const generateMockOrders = (date, tableNum) => {
    // Deterministic mock data based on date + table
    const orders = [];
    const seed = date.getDate() + tableNum; 
    const count = 3 + (seed % 3); // Min 3 parties per day

    for(let i=1; i<=count; i++) {
        orders.push({
            id: i,
            time: `${12+i}:00 PM`,
            items: [`Item A`, `Item B`, `Special Drink`],
            total: (50 + i * 10)
        });
    }
    return orders;
};

export default function BillsPage() {
  const [tables, setTables] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTable, setSelectedTable] = useState(null);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('/api/tables').then(res => setTables(res.data));
  }, []);

  const handleTableClick = (table) => {
    setSelectedTable(table);
    // In a real app, you would fetch from DB here: axios.get(`/api/orders?date=${...}&table=${...}`)
    // Here we generate the required mock data
    const mockData = generateMockOrders(selectedDate, table.tableNumber);
    setOrders(mockData);
  };

  return (
    <div className="min-h-screen bg-cream p-8 flex flex-col md:flex-row gap-8">
      {/* Left: Calendar & QRs */}
      <div className="w-full md:w-1/3 space-y-8">
        <div className="bg-white p-4 rounded shadow border-t-4 border-maroon">
          <h2 className="text-xl font-bold mb-4 text-maroon">Select Date</h2>
          <Calendar onChange={setSelectedDate} value={selectedDate} className="w-full border-none" />
        </div>

        {/* List of Tables (QRs) */}
        <div className="bg-white p-4 rounded shadow border-t-4 border-gold">
            <h2 className="text-xl font-bold mb-4 text-maroon">Tables for {selectedDate.toDateString()}</h2>
            <div className="grid grid-cols-3 gap-2 h-64 overflow-y-auto">
                {tables.map(t => (
                    <div 
                        key={t._id} 
                        onClick={() => handleTableClick(t)}
                        className={`cursor-pointer p-2 border rounded flex flex-col items-center hover:bg-gray-100 ${selectedTable?._id === t._id ? 'ring-2 ring-maroon' : ''}`}
                    >
                        <span className="text-xs font-bold mb-1">T-{t.tableNumber}</span>
                        <img src={t.qrCode} className="w-full" />
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Right: Order Details */}
      <div className="w-full md:w-2/3 bg-white p-8 rounded shadow border-l-4 border-maroon min-h-[500px]">
        <h2 className="text-3xl font-serif text-maroon mb-6">Order Details</h2>
        
        {!selectedTable ? (
            <p className="text-gray-500 italic">Select a date and click a table QR to view bills.</p>
        ) : (
            <div>
                <h3 className="text-xl font-bold text-gold mb-4">Table {selectedTable.tableNumber} - {selectedDate.toDateString()}</h3>
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order.id} className="border p-4 rounded bg-cream/30 flex justify-between items-center">
                            <div>
                                <p className="font-bold text-maroon">Party #{order.id} <span className="text-xs font-normal text-gray-600">({order.time})</span></p>
                                <p className="text-sm text-gray-600">{order.items.join(', ')}</p>
                            </div>
                            <div className="text-xl font-bold text-maroon">${order.total}</div>
                        </div>
                    ))}
                </div>
            </div>
        )}
      </div>
    </div>
  );
}