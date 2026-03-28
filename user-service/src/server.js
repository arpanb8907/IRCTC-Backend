import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import helmet from "helmet"

dotenv.config({path : "../.env"})

const app = express()
const PORT = process.env.PORT || 3001
// add middlewares

app.use(express.json());
app.use(helmet());
app.use(cookieParser());


app.get('/', (req, res) => {
     console.log("Request received")
    res.send('User service is running')        
})



app.get('/health',(req,res)=>{
    res.status(200).json({
        message : "ok"
    })
})



app.listen(PORT,()=>{
    console.log(`User-service is running on http://localhost:${PORT} `)
})

