const model = require('../models/movieModel');

const add=async(req,resp)=>{
    const data=new model(req.body)
    const result=await data.save()
    resp.json(result)
}

const shows=async(req,resp)=>{
    const result=await model.find()
    if (result!=null) {
        resp.json(result)
    } else {
        resp.json("no record found")
    } 
}


const show = async(req,res)=>{
    const result = await model.findById(req.params.id)
    if (result != null) {
        res.json(result)
    } else {
        res.json('No record found')
    }
}

const update=async(req,resp)=>{
    const result=await model.findByIdAndUpdate(req.params.id , req.body)
    resp.json(result)
}

const deleteMovie=async(req,resp)=>{
    const result=await model.findByIdAndDelete(req.params.id)
    resp.json(result)
}


module.exports={add,shows,show,update,deleteMovie}

