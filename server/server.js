/*import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import projectRoutes from './routes/projects.js';
import authRoutes from './routes/auth.js';
import contactRoutes from './routes/contact.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Allow frontend to talk to backend
app.use(
  cors({
    origin: ["http://localhost:5173"], // allow your Vite dev server
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(()=> console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
  });

app.get('/', (req,res)=> res.send('Shukri Redi Portfolio API'));

app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contact', contactRoutes);

app.listen(PORT, ()=> console.log(`🚀 Server running on port ${PORT}`));*/
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import projectRoutes from './routes/projects.js';
import authRoutes from './routes/auth.js'; // ✅ rename user.js → auth.js
import contactRoutes from './routes/contact.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// ✅ Proper CORS setup (only once)
app.use(
  cors({
    origin: ['http://localhost:5173'], // Vite dev server
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  })
);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

// Routes
app.get('/', (req, res) => res.send('Shukri Redi Portfolio API'));

app.use('/api/projects', projectRoutes);
app.use('/api/auth', authRoutes); // ✅ Correct login/register route
app.use('/api/contact', contactRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
