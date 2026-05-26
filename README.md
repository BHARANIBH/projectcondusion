# Pure Desi Country Chicken - E-commerce Platform

A modern, full-stack e-commerce platform for selling pure desi country chicken with a focus on health, quality, and natural farming practices.

## 🏗️ Project Structure

```
pure-desi-chicken/
├── frontend/
│   ├── index.html          # Main customer-facing app
│   ├── css/
│   │   └── style.css       # Additional styles
│   └── js/
│       └── main.js         # Frontend JavaScript
├── backend/
│   ├── server.js           # Express server
│   ├── package.json        # Dependencies
│   ├── .env               # Environment variables
│   ├── seed.js            # Database seeding script
│   ├── routes/
│   │   ├── orderRoutes.js     # Order management
│   │   ├── paymentRoutes.js   # Razorpay integration
│   │   ├── adminRoutes.js     # Admin panel routes
│   │   └── auth.js            # Authentication middleware
│   ├── models/
│   │   ├── Order.js           # Order schema
│   │   └── Product.js         # Product schema
│   └── middleware/
│       └── auth.js            # Authentication middleware
├── admin/
│   ├── index.html         # Admin login page
│   ├── login.html         # Admin login
│   ├── dashboard.html     # Admin dashboard
│   ├── orders.html        # Order management
│   └── js/
│       └── admin.js       # Admin JavaScript
└── README.md              # This file
```

## 🚀 Features

### Customer Features
- **Product Catalog**: Browse chicken products with detailed information
- **Shopping Cart**: Add/remove items, quantity management
- **Search & Filter**: Find products quickly
- **Flash Sales**: Time-limited offers
- **Health Benefits**: Educational content about pure desi chicken
- **Responsive Design**: Mobile-first approach

### Admin Features
- **Dashboard**: Sales statistics and overview
- **Order Management**: View, update, and track orders
- **Product Management**: Add/edit products
- **Authentication**: Secure admin login

### Technical Features
- **Payment Integration**: Razorpay payment gateway
- **Database**: MongoDB Atlas
- **Backend**: Node.js + Express
- **Frontend**: Vanilla JavaScript + HTML/CSS
- **Real-time Updates**: Live cart and order status

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Payment**: Razorpay
- **Authentication**: JWT
- **Deployment**: Ready for production

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- Razorpay account (for payments)

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd pure-desi-chicken
```

### 2. Backend Setup
```bash
cd backend
npm install
```

### 3. Environment Configuration
Update `backend/.env` with your credentials:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_uri
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
JWT_SECRET=your_jwt_secret
ADMIN_PASSWORD=your_admin_password
```

### 4. Seed Database
```bash
node seed.js
```

### 5. Start the Server
```bash
npm start
# or for development
npm run dev
```

### 6. Access the Application
- **Frontend**: http://localhost:5000
- **Admin Panel**: http://localhost:5000/admin

## 📱 Usage

### For Customers
1. Browse products on the homepage
2. Add items to cart
3. Proceed to checkout
4. Complete payment via Razorpay
5. Track order status

### For Admins
1. Login at `/admin/login.html`
2. View dashboard statistics
3. Manage orders and products
4. Update order statuses

## 🔒 Security Features

- JWT-based authentication
- Secure payment processing
- Input validation
- CORS protection
- Environment variable management

## 📊 Database Schema

### Products Collection
```javascript
{
  id: Number,
  name: String,
  weight: String,
  price: Number,
  originalPrice: Number,
  discount: Number,
  image: String,
  category: String,
  delivery: String,
  isHit: Boolean,
  isAvailable: Boolean,
  createdAt: Date
}
```

### Orders Collection
```javascript
{
  orderId: String,
  customerName: String,
  phone: String,
  email: String,
  address: String,
  city: String,
  pincode: String,
  deliverySlot: String,
  products: Array,
  quantity: Number,
  subtotal: Number,
  deliveryCharge: Number,
  totalPrice: Number,
  paymentStatus: String,
  orderStatus: String,
  paymentMethod: String,
  razorpayOrderId: String,
  razorpayPaymentId: String,
  createdAt: Date
}
```

## 🚀 Deployment

### Production Setup
1. Set environment variables
2. Configure MongoDB Atlas
3. Set up Razorpay credentials
4. Deploy backend to server (Heroku, AWS, etc.)
5. Serve frontend statically

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_production_mongodb_uri
RAZORPAY_KEY_ID=your_production_razorpay_key
RAZORPAY_KEY_SECRET=your_production_razorpay_secret
JWT_SECRET=your_secure_jwt_secret
ADMIN_PASSWORD=your_secure_admin_password
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Contact

**Bharani B H**
- Email: bharani@puredesichicken.com
- Phone: +91 98765 43210
- Website: [Pure Desi Country Chicken](https://puredesichicken.com)

---

**Pure Desi Country Chicken** - Healthy Protein, Naturally Grown 🐔</content>
<parameter name="filePath">c:\Users\dell\Documents\ecommerce new\README.md
