const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();

app.use(cors({
  origin: ['https://karmakarsharmila40.github.io', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI);

// Student Schema
const studentSchema = new mongoose.Schema({
  name: String,
  class: String,
  stream: String,
  email: String,
  guardianPhone: String,
  whatsappNumber: String,
  username: String,
  accessCode: String,
  fees: {
    entrance: { paid: Boolean, amount: Number, date: String, academicYears: [String], academicYear: String, paymentType: String, expiryMonths: Number },
    tuition: { paid: Boolean, amount: Number, date: String, months: [String], paymentType: String, expiryMonths: Number },
    others: [{ feeType: String, paid: Boolean, amount: Number, date: String, paymentType: String }]
  },
  paid: Boolean,
  amount: Number,
  feeDate: String,
  dueMonths: Number,
  expiryMonths: Number
});

// Receipt Schema
const receiptSchema = new mongoose.Schema({
  receiptNo: String,
  studentId: String,
  studentName: String,
  fees: [{ feeType: String, amount: Number }],
  totalAmount: Number,
  date: String,
  tuitionMonths: [String],
  academicYear: String,
  paymentType: String,
  createdAt: Date
});

// Message Schema
const messageSchema = new mongoose.Schema({
  studentId: String,
  studentName: String,
  message: String,
  reply: String,
  date: String,
  replied: Boolean
});

const Student = mongoose.model('Student', studentSchema);
const Receipt = mongoose.model('Receipt', receiptSchema);
const Message = mongoose.model('Message', messageSchema);



// Routes
app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (req, res) => {
  try {
    const { name, class: studentClass, stream, email, guardianPhone, whatsappNumber } = req.body;
    const username = name.toLowerCase().replace(/\s+/g, '');
    const accessCode = Math.random().toString(36).substr(2, 8).toUpperCase();
    
    const student = new Student({
      name,
      class: studentClass,
      stream,
      email,
      guardianPhone,
      whatsappNumber,
      username,
      accessCode,
      fees: { entrance: { paid: false }, tuition: { paid: false }, others: [] },
      paid: false,
      amount: 0,
      dueMonths: 0,
      expiryMonths: 6
    });
    
    await student.save();
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, student });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/receipts/:id', async (req, res) => {
  try {
    await Receipt.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/receipts', async (req, res) => {
  try {
    const receipts = await Receipt.find();
    res.json(receipts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/receipts', async (req, res) => {
  try {
    const receipt = new Receipt(req.body);
    await receipt.save();
    res.json({ success: true, receipt });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/messages', async (req, res) => {
  try {
    const messages = await Message.find();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const message = new Message(req.body);
    await message.save();
    res.json({ success: true, message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/messages/:id', async (req, res) => {
  try {
    const message = await Message.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, message });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Serve static files
app.use(express.static('.'));

// Serve main HTML file at root
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/fees_management.html');
});

// Fallback route for SPA
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    res.status(404).json({ error: 'API endpoint not found' });
  } else {
    res.sendFile(__dirname + '/fees_management.html');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));