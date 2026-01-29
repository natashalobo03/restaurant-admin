import dbConnect from '@/lib/dbConnect';
import Admin from '@/models/Admin';
import { NextResponse } from 'next/server';

export async function POST(req) {
  await dbConnect();
  const { phone, otp } = await req.json();
  
  // DUMMY OTP LOGIC
  if (otp !== '1234') {
    return NextResponse.json({ success: false, message: 'Invalid OTP' }, { status: 400 });
  }

  const admin = await Admin.findOne({ phone });
  if (!admin) {
    return NextResponse.json({ success: false, message: 'Admin not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, admin });
}