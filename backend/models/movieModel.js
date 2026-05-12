const mongoose = require('mongoose');

const movieSchema=new mongoose.Schema({
    name:String,
    content:String,
    imageUrl:String,
    director:String
})

const model=new mongoose.model('movie',movieSchema)

module.exports=model