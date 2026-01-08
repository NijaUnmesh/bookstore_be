const userModel=require("../models/userModel")
exports.getAllUsers=async(req,res)=>{
    try{
        let allUsers=await userModel.find({userType:{$ne:'Admin'}}).select('-password')
        res.status(200).json(allUsers)
    }
    catch(error){
        res.status(500).json({message:"something went wrong in server"})
    }
}