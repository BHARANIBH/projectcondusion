require('dotenv').config();
const twilioService = require('./services/twilioService');

// Test phone number - replace with your actual number for testing
const testPhone = '9380005746'; // Replace with your phone number
const testOTP = '123456';

async function testTwilio() {
    console.log('🧪 Testing Twilio SMS Integration');
    console.log('================================');

    try {
        console.log('Testing with phone:', testPhone);
        console.log('Testing with OTP:', testOTP);
        console.log('');

        const result = await twilioService.sendOTP(testPhone, testOTP);

        console.log('');
        console.log('🎯 Final Result:', result);

        if (result.success) {
            console.log('✅ SUCCESS: OTP sent successfully!');
            console.log('📡 Channel used:', result.channel);
        } else {
            console.log('❌ FAILED: OTP sending failed');
            console.log('🔍 Error:', result.error);
            if (result.details) {
                console.log('📋 Error details:', result.details);
            }
        }

    } catch (error) {
        console.log('💥 Unexpected error:', error.message);
    }
}

// Run the test
testTwilio();