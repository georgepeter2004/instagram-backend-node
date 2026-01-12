import express from 'express';
import routes from './router/router.mjs';
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json())


app.use('/api',routes)
const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log(`App is running on ${PORT}`)
})