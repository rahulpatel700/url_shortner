const mongoose=require("mongoose")




async function connectToMongoDB (dburl){

     mongoose.connect(dburl,)

.then(()=>{
    console.log("database connected")
})

.catch((err)=>{
    console.log("err in connecting database ",err)
})

}


module.exports=connectToMongoDB;
