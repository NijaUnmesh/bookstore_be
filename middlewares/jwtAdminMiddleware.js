const jwt=require('jsonwebtoken')
const jwtAdminMiddleware=async(req,res,next)=>{
     //if it is success only it should move on to the controller thats why we are giving next
     try{
        let token=req.headers.authorization.split(' ')[1]
        if(token){
            //logic for decoding
            let jwtData= await jwt.verify(token,process.env.jwtSecret)
            console.log(jwtData)
           if(jwtData){
             if(jwtData.userType=="Admin"){
                req.userMail=jwtData.email
                next()
            }else{
                res.status(401).json({message:"you are not a admin only admin can access this"})
            }
           }
            else{
                res.status(400).json({message:"Invalid token,please login"})
            }


        }else{
            res.status(400).json({message:"No token found please login"})
        }
     }
     catch(error){
        res.status(500).json({message:"error occured in server, while validating token"})
     }

}   
module.exports=jwtAdminMiddleware