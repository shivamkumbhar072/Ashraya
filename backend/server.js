import express from 'express';
import "dotenv/config";
import cors from 'cors';
import connectDB from './config/db.js';
import { clerkMiddleware } from '@clerk/express'
import clerkWebHook from './controllers/clerkWebHooks.js';

connectDB();
const app = express();
const port = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.post("/api/clerk", clerkWebHook);



app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


