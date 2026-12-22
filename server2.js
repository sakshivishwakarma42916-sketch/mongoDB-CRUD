const express = require('express')
const connectDB = require('./Config/Db')
const userRoute = require ('./route/userRoute')
const app = express()

app.use(express.json()) 
connectDB()

app.use('/api/user',userRoute)

app.get('/',(req,res) =>{
    res.send("API is working")
})




app.listen(3000,() =>{
    console.log("server is runnig")
})

