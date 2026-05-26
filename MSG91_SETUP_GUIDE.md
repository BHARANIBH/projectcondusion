# MSG91 OTP Integration Setup Guide

## 📱 Complete MSG91 OTP Integration for Your Desi Chicken Website

This guide will help you set up MSG91 OTP integration for WhatsApp and SMS authentication.

## 🔧 Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. MSG91 Account Setup
1. Sign up at [MSG91](https://msg91.com/)
2. Get your Auth Key from the dashboard
3. Create a WhatsApp Business account
4. Get your WhatsApp template ID
5. Set up your sender ID

### 3. Environment Configuration
Update your `.env` file with MSG91 credentials:

```env
# MSG91 OTP Configuration
MSG91_AUTH_KEY=your_msg91_auth_key_here
MSG91_SENDER_ID=DESIOTP
MSG91_WHATSAPP_NUMBER=918080123456  # Your WhatsApp Business number
MSG91_TEMPLATE_ID=your_template_id_here

# JWT Secret (for authentication)
JWT_SECRET=your_super_secret_key_here_change_this_in_production
```

### 4. WhatsApp Template Setup
Create a WhatsApp template in MSG91 with:
- **Template Name**: `otp_verification`
- **Content**: `Your OTP for Pure Desi Country Chicken is {{otp}}. Valid for 5 minutes.`
- **Variables**: `otp`

## 🚀 How It Works

### OTP Flow:
1. **WhatsApp First**: Tries to send OTP via WhatsApp (cheapest)
2. **SMS Fallback**: If WhatsApp fails, sends via SMS
3. **Voice Last Resort**: If SMS fails, uses voice call

### Features:
- ✅ WhatsApp OTP (Primary - Cheapest)
- ✅ SMS OTP (Fallback)
- ✅ Voice OTP (Last resort)
- ✅ JWT Authentication
- ✅ Rate limiting (3 attempts per minute)
- ✅ Auto-expiry (5 minutes)
- ✅ Local verification fallback

## 📱 Frontend Usage

### Login Flow:
1. Click "Login" button in header
2. Enter 10-digit phone number
3. Receive OTP via WhatsApp/SMS
4. Enter OTP to verify
5. Automatic login and JWT storage

### User Management:
- User profiles stored in MongoDB
- Phone number verification
- Order history tracking
- Address management

## 🔐 Security Features

- **Rate Limiting**: 3 OTP requests per minute per phone
- **OTP Expiry**: 5 minutes validity
- **JWT Tokens**: Secure authentication
- **Phone Validation**: 10-digit Indian numbers only
- **Attempt Tracking**: Prevents brute force attacks

## 🧪 Testing

### Development Mode:
- OTPs are logged to console
- Debug OTP shown in response (remove in production)
- Use any 10-digit number for testing

### Production Mode:
- Remove `debug_otp` from responses
- Set strong JWT secret
- Enable proper error handling

## 📊 API Endpoints

### Send OTP
```http
POST /api/otp/send
Content-Type: application/json

{
  "phone": "9876543210"
}
```

### Verify OTP
```http
POST /api/otp/verify
Content-Type: application/json

{
  "phone": "9876543210",
  "otp": "123456"
}
```

### Resend OTP
```http
POST /api/otp/resend
Content-Type: application/json

{
  "phone": "9876543210"
}
```

### Get Profile
```http
GET /api/otp/profile
Authorization: Bearer <jwt_token>
```

## 🎯 Integration Checklist

- [ ] MSG91 account created
- [ ] Auth key obtained
- [ ] WhatsApp Business account linked
- [ ] Template created and approved
- [ ] Environment variables set
- [ ] Server restarted
- [ ] Frontend login tested
- [ ] OTP verification working
- [ ] User profiles saving correctly

## 💰 Pricing (Approximate)

- **WhatsApp OTP**: ₹0.30-0.50 per OTP
- **SMS OTP**: ₹1.50-2.50 per OTP
- **Voice OTP**: ₹3.00-5.00 per OTP

## 🔧 Troubleshooting

### Common Issues:

1. **WhatsApp not working**: Check template approval status
2. **SMS not sending**: Verify sender ID configuration
3. **Invalid phone format**: Ensure 10-digit numbers without country code
4. **Rate limiting**: Wait 60 seconds between requests

### Debug Tips:
- Check server logs for MSG91 API responses
- Use development mode to see debug OTPs
- Test with different phone numbers
- Verify environment variables are loaded

## 📞 Support

For MSG91 setup help:
- MSG91 Dashboard: https://msg91.com/
- Documentation: https://docs.msg91.com/
- Support: support@msg91.com

---

**Happy coding! 🎉**