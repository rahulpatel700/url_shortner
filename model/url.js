const { Timestamp } = require("bson")
const mongoose=require("mongoose")

const urlSchema=new mongoose.Schema(
    {
    shortid:{
        type:String,
        required:true,
        unique:true,
    },

    redirectUrl:{
        type:String,
        required:true,

    },

    visitHistory:[{Timestamp:{type:Number}}]

    }
)


const URL =mongoose.model("url",urlSchema)

module.exports=URL;