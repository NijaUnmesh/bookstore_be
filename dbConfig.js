const mongoose=require('mongoose')
const connectionString=process.env.connectionString;
mongoose.connect(
connectionString
).then(()=>{
    console.log("successfully connected to mongodb")
}).catch((err)=>{
    console.log(err)
})