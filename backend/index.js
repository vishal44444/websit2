const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const productRoutes = require('./routes/product');

dotenv.config();            // Load .env variables
const app = express();

app.use(cors({origin: "http://localhost:3000"}));            // Allow frontend communication
app.use(express.json());    // Parse JSON request bodies

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// API routes
app.use('/api/products', productRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Grocery Backend Running');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
