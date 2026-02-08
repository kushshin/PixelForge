import express from 'express';
const app = express();
import dotenv from 'dotenv'
import cors from 'cors';
import connectDB from './DBConnection.js'
import cookieParser from 'cookie-parser';
import userRoute from './Routes/userRoutes.js'
import authRoute from './Routes/authRoutes.js'
import projectRoute from './Routes/projectRoutes.js'
import documentRoute from './Routes/docRoutes.js'
import errorHandler from './Middlewares/errorHandlers.js';


dotenv.config()
const PORT = process.env.PORT || 3000

app.use(cors(
    
        // origin: "https://full-stack-blog-website-eta.vercel.app",
        // methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        { origin: true,
        credentials: true
    }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use('/api/user',userRoute)
app.use('/api/auth',authRoute)
app.use('/api/project',projectRoute)
app.use('/api/doc',documentRoute)

app.get("/check-token", (req, res) => {
    console.log("Token from cookie:", req.cookies.Token);
    res.send("Check terminal for cookie token.");
});

connectDB()



app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})