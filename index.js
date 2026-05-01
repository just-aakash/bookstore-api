const express = require('express');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
connectDB();

app.use(express.json());
app.use('/api/books', bookRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Welcome!' });
});

app.use((req, res, next) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

const PORT = 8080;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
