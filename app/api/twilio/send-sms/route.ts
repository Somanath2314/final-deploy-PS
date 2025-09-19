import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';
import connectDB from '@/lib/mongodb';
import { Appointment } from '@/lib/models/Appointment';
import { NGOProfile } from '@/lib/models/NGOProfile';

export async function POST(request: NextRequest) {
  try {
    const { phoneNumber, reportId, patientName, reportUrl, latitude, longitude, address } = await request.json();

    if (!phoneNumber || !reportId || !patientName || !reportUrl) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Persist an appointment entry (assign nearest NGO if lat/lng provided)
    await connectDB();
    let ngoForCase: any = null;
    if (typeof latitude === 'number' && typeof longitude === 'number') {
      const ngos = await NGOProfile.find({ latitude: { $ne: null }, longitude: { $ne: null } }).lean();
      let best: any = null;
      let bestDist = Number.POSITIVE_INFINITY;
      for (const n of ngos) {
        const dLat = (n.latitude || 0) - latitude;
        const dLng = (n.longitude || 0) - longitude;
        const dist = Math.sqrt(dLat * dLat + dLng * dLng);
        if (dist < bestDist) { bestDist = dist; best = n; }
      }
      ngoForCase = best;
    }

    const appointment = await Appointment.create({
      reportId,
      reportUrl,
      patientName,
      patientPhone: phoneNumber,
      ngoId: ngoForCase?._id ? String(ngoForCase._id) : undefined,
      ngoName: ngoForCase?.organizationName,
      doctorPhone: undefined,
      status: 'new',
      medications: [],
      location: typeof latitude === 'number' && typeof longitude === 'number' ? { latitude, longitude, address } : undefined
    });

    // Check if Twilio is configured
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    const fromNumber = process.env.TWILIO_PHONE_NUMBER;

    if (!accountSid || !authToken || !fromNumber) {
      return NextResponse.json(
        { error: 'Twilio not configured properly' },
        { status: 500 }
      );
    }

    // Check if we have a valid Account SID (starts with AC)
    if (!accountSid.startsWith('AC')) {
      // Demo mode - simulate SMS sending
      console.log('Demo Mode: SMS would be sent to +919731957518');
      console.log('Message:', `🏥 HealthBridge Alert\n\nPatient: ${patientName}\nReport ID: ${reportId}\n\nView full medical report: ${reportUrl}\n\nThis is an urgent medical case requiring immediate attention.`);
      
      return NextResponse.json({
        success: true,
        messageSid: 'demo_message_' + Date.now(),
        status: 'queued',
        message: 'SMS sent successfully to doctor (Demo Mode)',
        appointment
      });
    }

    // Initialize Twilio client for real SMS
    const client = twilio(accountSid, authToken);
    
    // Create the SMS message (shortened for trial account)
    const message = `Hi! Medical report ${reportId} for ${patientName}: ${reportUrl}`;

    // Send SMS to both numbers
    const phoneNumbers = ['+919353926018', '+919731957518'];
    const results: any[] = [];

    for (const phoneNumber of phoneNumbers) {
      try {
        const messageResponse = await client.messages.create({
          body: message,
          from: fromNumber,
          to: phoneNumber,
        });

        console.log(`SMS Details for ${phoneNumber}:`, {
          messageSid: messageResponse.sid,
          status: messageResponse.status,
          to: phoneNumber,
          from: fromNumber,
          errorCode: messageResponse.errorCode,
          errorMessage: messageResponse.errorMessage
        });

        results.push({
          phoneNumber,
          messageSid: messageResponse.sid,
          status: messageResponse.status,
          success: true,
          errorCode: messageResponse.errorCode,
          errorMessage: messageResponse.errorMessage
        });
      } catch (error) {
        console.error(`SMS Error for ${phoneNumber}:`, error);
        results.push({
          phoneNumber,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    const successCount = results.filter(r => r.success).length;
    const totalCount = results.length;

    return NextResponse.json({
      success: successCount > 0,
      message: `SMS sent to ${successCount}/${totalCount} numbers`,
      results: results,
      details: {
        from: fromNumber,
        totalSent: successCount,
        totalAttempted: totalCount
      },
      appointment
    });

  } catch (error) {
    console.error('Twilio SMS Error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to send SMS',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}