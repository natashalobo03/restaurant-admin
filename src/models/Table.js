import mongoose from 'mongoose';

const TableSchema = new mongoose.Schema({
  tableNumber: Number,
  isOccupied: { type: Boolean, default: false },
  qrCode: String, // Base64 string of the QR
});

export default mongoose.models.Table || mongoose.model('Table', TableSchema);