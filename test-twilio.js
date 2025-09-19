// Test script to verify Twilio SMS functionality
require('dotenv').config({ path: '.env.local' });

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
const targetPhone = '+919731957518'; // Indian phone number with country code

// First, log the environment variables to verify they're loaded correctly
console.log('Twilio Configuration:');
console.log(`- Account SID: ${accountSid}`);
console.log(`- Auth Token: ${authToken?.substring(0, 4)}...${authToken?.substring(authToken.length - 4)}`); // Partial display for security
console.log(`- From Phone: ${twilioPhone}`);
console.log(`- To Phone: ${targetPhone}`);
console.log('\n');

// Import the Twilio library
const twilio = require('twilio');

async function sendTestSMS() {
  try {
    console.log('Initializing Twilio client...');
    const client = twilio(accountSid, authToken);
    
    console.log('Sending test SMS...');
    const message = await client.messages.create({
      body: '🏥 HealthBridge Test SMS: This is a test message to verify SMS functionality',
      from: twilioPhone,
      to: targetPhone
    });
    
    console.log('SMS sent successfully!');
    console.log(`- Message SID: ${message.sid}`);
    console.log(`- Status: ${message.status}`);
    return message;
  } catch (error) {
    console.error('Error sending SMS:');
    console.error(error.message);
    if (error.code) {
      console.error(`Error code: ${error.code}`);
    }
    return null;
  }
}

sendTestSMS();