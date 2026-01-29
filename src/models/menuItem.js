import mongoose from 'mongoose';

const MenuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String, // URL
  description: String,
});

export default mongoose.models.MenuItem || mongoose.model('MenuItem', MenuItemSchema);