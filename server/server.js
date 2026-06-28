import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';


dotenv.config();

// Connect to MongoDB before starting the server
connectDB();

const app = express();

// --- Middleware ---
app.use(cors()); 
app.use(express.json()); 

// --- Routes ---
app.use('/api/tasks', taskRoutes);

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Task Tracker API is running ✅' });
});

// --- Start Server ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
