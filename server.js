// Entry point that connects DB, starts HTTP server, and initializes Socket.io.

require('dotenv').config();
// const express = require("express");
const http = require('http');
const { app } = require('./src/app');
const { connectDB } = require('./src/config/db');
const { initSocket } = require('./src/socket');

// const app = express();
const PORT = process.env.PORT || 4000;

// Test route
// app.get("/", (req, res) => {
//   res.send("✅ API is working!");
// });


async function start() {
  try {
    // Connect to database
    await connectDB();

    // Create HTTP server from Express app
    const server = http.createServer(app);

    // Initialize Socket.io
    initSocket(server);

    // Start listening
    server.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();

// // server.js (entry point)
// require('dotenv').config();
// const http = require('http');
// const express = require('express');
// const { app } = require('./src/app'); // app contains routes except webhook (see note)
// const { connectDB } = require('./src/config/db');
// const { initSocket } = require('./src/socket');

// // Import the webhook handler separately
// const webhookHandler = require('./src/controllers/webhook.controller').xenditWebhook;

// // create express instance for mounting raw route before express.json (to ensure raw body)
// const expressApp = express();

// // IMPORTANT: Mount raw parser for webhook path BEFORE other body parsers (or use separate server)
// expressApp.post('/webhooks/xendit', express.raw({ type: 'application/json' }), webhookHandler);

// // Mount the rest of the app (which already uses express.json inside src/app.js)
// expressApp.use('/', app);

// const PORT = process.env.PORT || 4000;

// async function start() {
//   try {
//     await connectDB();
//     const server = http.createServer(expressApp);
//     initSocket(server);
//     server.listen(PORT, () => console.log(`🚀 API running on http://localhost:${PORT}`));
//   } catch (err) {
//     console.error('Failed to start', err);
//     process.exit(1);
//   }
// }

// start();
