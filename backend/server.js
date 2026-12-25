
import express from "express"
import router from "./routes/authRoutes.js"
import cors from "cors";
import cookieParser from "cookie-parser";



const app = express()


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

app.use(express.json({ limit: "10kb" }));
app.use(router)


app.listen(process.env.PORT , ()=>{
    console.log(`running on port http://localhost:${process.env.PORT}`)
})
