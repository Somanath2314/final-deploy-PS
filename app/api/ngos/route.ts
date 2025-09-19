import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { NGOProfile } from '@/lib/models/NGOProfile';
import { User } from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    // Fetch NGO profiles
    const ngos = await NGOProfile.find({}).lean();
    console.log('[NGOS API] Raw NGO profiles from DB:', ngos);

    // Fetch associated users separately to avoid populate issues
    const userIds = ngos.map((n: any) => n.userId).filter(Boolean);
    const users = await User.find({ _id: { $in: userIds } })
      .select('email uniqueId country')
      .lean();
    console.log('[NGOS API] Related users fetched:', users);
    const userMap = new Map(users.map((u: any) => [String(u._id), u]));

    // Transform the data to match the MapView component's expected format
    const transformedNGOs = ngos.map((ngo, index) => ({
      id: ngo._id,
      name: ngo.organizationName,
      // Use actual coordinates if available, otherwise use default spread around Bangalore
      lat: ngo.latitude || (12.975 + (index * 0.01)),
      lng: ngo.longitude || (77.605 + (index * 0.01)),
      ngoType: ngo.specializations?.[0] || 'NGO',
      services: ngo.servicesOffered || [],
      contact: ngo.contactPersonPhone || 'Contact not available',
      availability: ngo.address || '24/7',
      // Additional fields from database
      email: userMap.get(String(ngo.userId))?.email,
      uniqueId: userMap.get(String(ngo.userId))?.uniqueId,
      country: userMap.get(String(ngo.userId))?.country,
      createdAt: ngo.createdAt
    }));

    console.log('[NGOS API] Transformed NGOs returned:', transformedNGOs);

    return NextResponse.json({
      success: true,
      ngos: transformedNGOs
    });

  } catch (error) {
    console.error('Error fetching NGOs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
