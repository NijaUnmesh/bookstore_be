//import statements should be at the top
//this env should be first
require('dotenv').config()
const express=require('express')
const cors=require('cors')
const router=require('./routes')
require('./dbConfig')


const server=new express()

server.use(cors())//to accept all then we can put cors()
server.use(express.json())
server.use('uploads',express.static('./uploads'))
server.use(router)
  
const Port=3000
server.listen(Port,()=>{
  console.log("Server is successfully running in port",Port)
})
