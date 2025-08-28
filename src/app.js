// Creates the Express app: middleware, routes, and error handling.

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const { errorHandler } = require('./middleware/errorHandler');

// Routers
const authRoutes = require('./routes/auth.routes');
const productsRoutes = require('./routes/products.routes');
const stockRoutes = require('./routes/stock.routes');
const ordersRoutes = require('./routes/orders.routes');

const app = express();

// Allow JSON request bodies
app.use(express.json());

// Allow cross-origin requests from your web app
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true, credentials: true }));

// HTTP logging
app.use(morgan('dev'));

// Health check
app.get('/health', (req, res) => res.json({ ok: true }));

// API routes
app.use('/auth', authRoutes);
app.use('/products', productsRoutes);
app.use('/stock', stockRoutes);
app.use('/orders', ordersRoutes);

// Central error handler (must be after routes)
app.use(errorHandler);

module.exports = { app };

// // src/app.js
// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');

// const authRoutes = require('./routes/auth.routes'); // your auth routes
// const ordersRoutes = require('./routes/orders.routes'); // orders etc
// const webhooksRoutes = require('./routes/webhooks.routes'); // webhook route uses raw body, mounted separately in server.js

// const app = express();

// // JSON body parser for normal routes
// app.use(express.json());

// // cookie parser to read cookies (refresh token)
// app.use(cookieParser());

// // CORS: allow client origin & allow credentials (cookies)
// app.use(cors({
//   origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
//   credentials: true
// }));

// // mount api routes
// app.use('/auth', authRoutes);
// app.use('/orders', ordersRoutes);

// // note: webhooks route will be mounted with express.raw in server.js to preserve raw body for signature verification

// module.exports = { app };
