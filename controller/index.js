const express=require("express")

const mongoose=require("mongoose")
const URL=require("../model/url.js")
const {nanoid} =require("nanoid");
const { Timestamp } = require("bson");


const app = express();

app.use(express.urlencoded({extended:true}))





async function handleUrlPost (req,res){
 
const body=req.body;
const shortid=nanoid(5);

await URL.create ({

    shortid:shortid,
    redirectUrl:body.url,
    visitHistory:[],

})
 console.log(shortid)
 console.log(body.url)
return res.json({urls:`http://localhost:8003/:${shortid}`})



}





async function handleRedUrl (req,res){
 
const shortUrl=req.params.id
const orgUrl=await URL.findOneAndUpdate({shortid:shortUrl}

    ,
    {
        $push:{
            visitHistory:{
                Timestamp:Date.now(),
            }
        }
    }
)

  if (!orgUrl) {
    // If no matching URL found, send 404 or some error response
    return res.status(404).send("Short URL not found");
  }
return res.redirect(orgUrl.redirectUrl)

}


module.exports={
handleUrlPost,handleRedUrl
}