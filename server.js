js
const fs = require('fs');
const uploadDir = 'public/uploads';

// Create uploads folder if it doesn't exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
const express = require('express');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Static files (frontend + uploaded images)
app.use(express.static('public'));
app.use('/uploads', express.static('public/uploads'));

// Setup multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Upload route (from admin page)
app.post('/upload', upload.single('design'), (req, res) => {
  res.redirect('/admin.html');
});

// API to send list of uploaded image file names
app.get('/images', (req, res) => {
  fs.readdir('public/uploads', (err, files) => {
    if (err) return res.status(500).json([]);
    res.json(files);
  });
});

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));


