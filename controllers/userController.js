const userModel = require('../models/userModel')
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    let userName = req.body.userName
    let email = req.body.email
    let password = req.body.password

    try {
        if (userName && email && password) {
            let existingUser = await userModel.findOne({ email: email })
            if (existingUser) {
                res.status(409).json({ message: "User with this email id already exists" })
            } else {
                let newUser = new userModel({ userName, password, email })
                await newUser.save() //save as insertone in mongodb here used mongoose
                res.status(201).json(newUser)
            }

        }
        else {
            res.status(400).json({ message: "Please fill the fields" })
        }

    } catch (error) {
        res.status(500).json({ message: "Server Error" }) //if server error occurs
    }
}

exports.loginUser = async (req, res) => {
    try {
        let email = req.body.email
        let password = req.body.password

        let existingUser = await userModel.findOne({ email: email })
        if (existingUser) {
            if (existingUser.password == password) {
                let payload = {
                    email: existingUser.email,
                    userType: existingUser.userType,
                    userName: existingUser.userName
                }

                let token = await jwt.sign(payload, process.env.jwtSecret)

                res.status(200).json({ message: "Login Successfull", token: token, user: existingUser })
            }
            else {
                res.status(401).json({ message: "password is incorrect" })
            }
        } else {
            res.status (404).json({ message: "There is no one with his email id is registered here" })
        }
    }
    catch {
        res.status(500).json({ message: "Error occured in server" })
    }
}

exports.googleLogin = async (req, res) => {
    try {
        let { userName, email, profilePic } = req.body
        let existingUser = await userModel.findOne({ email: email })
        if (existingUser) {
            //login
            let payload = {
                email: existingUser.email,
                userType: existingUser.userType,
                userName: existingUser.userName
            }
             let token = await jwt.sign(payload, process.env.jwtSecret)
             res.status(200).json({message:"Google login success",token:token,user:existingUser})
        }
        else {
            //register
            // in real applicatiom regenerate random password
               let newUser=new userModel({userName,email,profilePic,password:'googlePswd'}) 
               await newUser.save()

            let payload = {
                email: newUser.email,
                userType:  newUser.userType,
                userName:  newUser.userName
            }
            let token = await jwt.sign(payload, process.env.jwtSecret)
            res.status(201).json({message:"google reg successfull",token:token,user:newUser})
        }
    }
    catch (error) {
        console.log(error)
        res.status(500).json({ message: "Error occured in server" })
    }
} 

exports.updateProfile=async(req,res)=>{
    try{
         let {userName,password,bio}=req.body  //json or text content
         let image=req.file.filename //images are included in the files
         console.log(image)

         let {id}=req.params
         let updatedUser=await userModel.findByIdAndUpdate({_id:id},{userName,password,bio,profilePic:image},{new:true}) //to return the latest or the updated value
         res.status(200).json({message:'Successfully Updated',updatedUser})
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:'something went wrong in the server'})
    }
}