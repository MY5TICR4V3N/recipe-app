import express from 'express';
import dotenv from 'dotenv';
import recipeRoutes from './routes/recipe.js';
import connectDB from './config/db.js';
import cors from 'cors'
import user from './routes/userRoutes.js';

dotenv.config();

const app = express();
connectDB();
app.use(cors())
app.use(express.json());
const PORT = process.env.PORT;
app.use("/",user)
app.use('/recipes', recipeRoutes);

app.listen(PORT, (err) => {
  console.log(`Server is running on port ${PORT}`);
});


