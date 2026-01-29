import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
  name: String,
  phone: { type: String, required: true, unique: true },
  restaurantName: String,
  address: String,
});

export default mongoose.models.Admin || mongoose.model('Admin', AdminSchema);