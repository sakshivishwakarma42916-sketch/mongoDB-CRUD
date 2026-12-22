const mongoose = require('mongoose')

const connectDB = async()=>{
    try {
        await mongoose.connect('mongodb://localhost:27017/task')
        console.log("mongodb connected successfully")
        
    } catch (error) {
        
    }
}





module.exports= connectDB