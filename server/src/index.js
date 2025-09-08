import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/error.js';


import authRoutes from './routes/auth.routes.js';
import itemRoutes from './routes/item.routes.js';
import cartRoutes from './routes/cart.routes.js';


const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan('dev'));


app.get('/', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/api/cart', cartRoutes);


app.use(errorHandler);


const start = async () => {
await connectDB();
app.listen(process.env.PORT, () => console.log(`API running on :${process.env.PORT}`));
};
start();