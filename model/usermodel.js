const mongoose = require('mongoose')

const  UserSchema = new mongoose.Schema({
    name :String,
    age: String,
    phone: String,
    category: String

    
    
})

module.exports = mongoose.model('Users',UserSchema)