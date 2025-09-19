import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Appointment } from '@/lib/models/Appointment';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const searchParams = request.nextUrl.searchParams;
    const ngoId = searchParams.get('ngoId') || undefined;
    const status = searchParams.get('status') || undefined;

    const query: any = {};
    if (ngoId) query.ngoId = ngoId;
    if (status) query.status = status;

    const items = await Appointment.find(query).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, items });
  } catch (error) {
    console.error('Appointments GET error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const item = await Appointment.create(body);
    return NextResponse.json({ success: true, item });
  } catch (error) {
    console.error('Appointments POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: 'id is required' }, { status: 400 });
    const item = await Appointment.findByIdAndUpdate(id, updates, { new: true });
    return NextResponse.json({ success: true, item });
  } catch (error) {
    console.error('Appointments PATCH error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


