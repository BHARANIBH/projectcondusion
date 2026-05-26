const path = require('path');
const dns = require('dns');
const http = require('http');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const { Server } = require('socket.io');

dns.setServers(['8.8.8.8', '8.8.4.4']);
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] },
});

// Make io accessible in routes
app.set('io', io);

app.use(express.json());
app.use(cors());

// MongoDB
mongoose.connection.on('connected', () => console.log('✅ MongoDB Atlas connected'));
mongoose.connection.on('error', err => console.error('❌ Mongoose error:', err));
mongoose.connection.on('disconnected', () => console.warn('⚠️ MongoDB disconnected'));

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  family: 4,
})
.then(() => console.log('📦 Mongoose connection open'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// ── Socket.IO Rooms & Events ──────────────────────────────
io.on('connection', socket => {
  console.log(`🔌 Socket connected: ${socket.id}`);

  // Client joins a room based on role
  socket.on('join', ({ room }) => {
    socket.join(room);
    console.log(`   └─ joined room: ${room}`);
  });

  // Delivery agent sends live GPS location
  socket.on('agent:location', ({ orderId, lat, lng }) => {
    io.to(`order:${orderId}`).emit('agent:location', { lat, lng });
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Socket disconnected: ${socket.id}`);
  });
});

// Export socket emitter helper for routes
// mongoId  = order._id (MongoDB ObjectId string)
// extra.orderId = custom "DESI..." orderId string
app.emitOrderUpdate = (mongoId, status, extra = {}) => {
  const payload = { orderId: mongoId, status, orderStatus: status, ...extra };

  // Emit to room keyed on MongoDB _id (used by orderRoutes)
  io.to(`order:${mongoId}`).emit('order:status', payload);

  // ALSO emit to room keyed on custom orderId — this is what the customer Expo
  // app joins (joinOrderRoom uses the "DESI..." string returned after checkout)
  if (extra.orderId && extra.orderId !== mongoId) {
    io.to(`order:${extra.orderId}`).emit('order:status', {
      ...payload, orderId: extra.orderId,
    });
  }

  // Broadcast to partner & delivery web dashboards
  io.to('partners').emit('order:updated', payload);
  io.to('delivery').emit('order:updated', payload);
};

// ── Health & Config ──────────────────────────────────────
app.get('/api/ping', (req, res) => res.json({ status: 'ok' }));
app.get('/api/status', (req, res) => res.json({
  mongoReadyState: mongoose.connection.readyState,
  connected: mongoose.connection.readyState === 1,
}));
app.get('/api/config/maps', (req, res) => res.json({ googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '' }));
app.get('/api/config/payment', (req, res) => res.json({ razorpayKeyId: process.env.RAZORPAY_KEY_ID || '' }));

// ── API Routes ────────────────────────────────────────────
const addressRoutes  = require('./routes/addressRoutes');
const otpRoutes      = require('./routes/otpRoutes');
const paymentRoutes  = require('./routes/paymentRoutes');
const adminRoutes    = require('./routes/adminRoutes');
const partnerRoutes  = require('./routes/partnerRoutes');
const deliveryRoutes = require('./routes/deliveryRoutes');
const orderRoutes    = require('./routes/orderRoutes');

app.use('/api/addresses', addressRoutes);
app.use('/api/otp',       otpRoutes);
app.use('/api/payments',  paymentRoutes);
app.use('/api/admin',     adminRoutes);
app.use('/api/partner',   partnerRoutes);
app.use('/api/delivery',  deliveryRoutes);
app.use('/api/orders',    orderRoutes);

// ── Static Web Apps ───────────────────────────────────────
const staticOpts = { dotfiles: 'allow' };
app.use(express.static(path.join(__dirname, '..', 'customer'), staticOpts));
app.use('/partner',  express.static(path.join(__dirname, '..', 'partner'), staticOpts));
app.use('/delivery', express.static(path.join(__dirname, '..', 'delivery'), staticOpts));
app.use('/admin',    express.static(path.join(__dirname, '..', 'admin'), staticOpts));

app.get('/partner/*',  (req, res) => res.sendFile(path.join(__dirname, '..', 'partner', 'index.html')));
app.get('/delivery/*', (req, res) => res.sendFile(path.join(__dirname, '..', 'delivery', 'index.html')));
app.get('/admin/*',    (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'index.html')));
app.get('*',           (req, res) => res.sendFile(path.join(__dirname, '..', 'customer', 'index.html')));

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`   Customer  → http://localhost:${PORT}/`);
  console.log(`   Partner   → http://localhost:${PORT}/partner`);
  console.log(`   Delivery  → http://localhost:${PORT}/delivery`);
  console.log(`   Admin     → http://localhost:${PORT}/admin`);
  console.log(`   Socket.IO → ws://localhost:${PORT}\n`);
});

module.exports = { app, io };
