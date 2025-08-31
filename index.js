const express=require("express")
const connectToMongoDB=require("./connection")
const {handleUrlPost,handleRedUrl}=require("./controller")

const PORT=8003;

const app = express();


//connecting db 

const dbUrl="mongodb://127.0.0.1:27017/url_shortner"

connectToMongoDB(dbUrl);

app.use(express.urlencoded({extended:true}))
//geting original url 

app.post("/url",handleUrlPost)

app.get("/url/:id",handleRedUrl)



app.listen(PORT,()=>{
    console.log(`server is runnig at port ${PORT}` )
})