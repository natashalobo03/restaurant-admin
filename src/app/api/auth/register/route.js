import dbConnect from '@/lib/dbConnect';
import Admin from '@/models/Admin';
import { NextResponse } from 'next/server';

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const admin = await Admin.create(body);
  return NextResponse.json({ success: true, admin });
}