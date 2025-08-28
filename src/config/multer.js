// src/config/multer.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure upload dir exists
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

// disk storage settings
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // store files in uploads/ folder
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // unique filename: timestamp-originalname
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  }
});

const upload = multer({ storage });

module.exports = upload;
