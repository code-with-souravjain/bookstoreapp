import express from 'express';
import dotenv from 'dotenv';
import connectDB from './database/db.js';
import cors from 'cors'

import bookRoute from './route/book.route.js';
import userRoute from './route/user.route.js'

const app = express();

dotenv.config(); 

app.use(cors());
app.use(express.json())
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

// Server start
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
