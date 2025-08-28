// src/config/xendit.js
// initialize Xendit SDK using secret key from .env
const { Xendit } = require('xendit-node');              // official SDK
const x = new Xendit({ secretKey: process.env.XENDIT_API_KEY || '' }); // create instance
// Export common clients (Invoice example)
module.exports = {
  Invoice: x.Invoice, // class you can instantiate in controllers
};