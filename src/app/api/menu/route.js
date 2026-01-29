import dbConnect from '@/lib/dbConnect';
import MenuItem from '@/models/MenuItem';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  const items = await MenuItem.find({});
  return NextResponse.json(items);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const item = await MenuItem.create(body);
  return NextResponse.json(item);
}

export async function PUT(req) {
  await dbConnect();
  const { _id, ...update } = await req.json();
  const item = await MenuItem.findByIdAndUpdate(_id, update, { new: true });
  return NextResponse.json(item);
}

export async function DELETE(req) {
  await dbConnect();
  const { id } = await req.json();
  await MenuItem.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}