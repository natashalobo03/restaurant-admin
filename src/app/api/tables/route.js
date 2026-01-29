import dbConnect from '@/lib/dbConnect';
import Table from '@/models/Table';
import QRCode from 'qrcode';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  const tables = await Table.find({}).sort({ tableNumber: 1 });
  return NextResponse.json(tables);
}

// Initialize or Reset Tables
export async function POST(req) {
  await dbConnect();
  const { count } = await req.json();
  
  // Clear existing (Simple logic for this demo)
  await Table.deleteMany({});
  
  const tables = [];
  for (let i = 1; i <= count; i++) {
    const qr = await QRCode.toDataURL(`http://restaurant.com/menu/table/${i}`);
    tables.push({ tableNumber: i, qrCode: qr, isOccupied: false });
  }
  
  await Table.insertMany(tables);
  return NextResponse.json({ success: true });
}

export async function PUT(req) {
  await dbConnect();
  const { id, isOccupied } = await req.json();
  const table = await Table.findByIdAndUpdate(id, { isOccupied }, { new: true });
  return NextResponse.json(table);
}