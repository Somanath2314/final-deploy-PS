# Twilio Setup Instructions

## Environment Variables Required

Create a `.env.local` file in the root directory with the following variables:

```env
# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3002
```

## How to Get Twilio Credentials

1. **Sign up for Twilio**: Go to [https://www.twilio.com/](https://www.twilio.com/)
2. **Get Account SID and Auth Token**: 
   - Go to your Twilio Console Dashboard
   - Find "Account Info" section
   - Copy your Account SID and Auth Token
3. **Get a Phone Number**:
   - Go to Phone Numbers > Manage > Buy a number
   - Purchase a phone number for SMS
   - Copy the phone number (include country code, e.g., +1234567890)

## Testing the Integration

1. Set up your environment variables
2. Start the development server: `npm run dev`
3. Go to `/report/20` or `/report/90`
4. Click the "Ping Doctor" button
5. Check the console for any errors
6. The SMS will be sent to the phone number specified in the code

## Current Configuration

- **Test Phone Number**: Currently set to `+1234567890` in the code
- **SMS Message**: Includes patient name, report ID, and direct link to the report
- **Report URLs**: Automatically generated based on current domain

## Production Deployment

For production, make sure to:
1. Use real Twilio credentials
2. Update the phone number to the actual doctor's number
3. Set `NEXT_PUBLIC_APP_URL` to your production domain
4. Consider adding phone number validation and doctor selection