const purchaseModel = require("../models/purchaseModel");
//for stripe
const stripe=require('stripe')(process.env.stripeKey)
//line items (array of objects)

exports.buyBook=async(req,res)=>{
    try{
        let {bookId,bookName,bookDesc,sellerMail,bookImage,price,discountPrice}=req.body
        let buyerMail=req.userMail


        //payment gateway

        let actualAmount=price=discountPrice

        const line_items=[
            {
                price_data:{
                    currency:'usd',
                    product_data:{
                        name:bookName,
                        description:bookDesc,
                        images:[bookImage],
                        metadata:{
                            title:bookName,
                            sellerMail:sellerMail,
                            bookId:bookId,
                            price:price,
                            discountPrice:discountPrice,
                            buyerMail:buyerMail
                        },
                    },
                    //1 dollar=100 cent,
                    unit_amount:Math.round(actualAmount*100)
                },
                quantity:1,
            },
        ];

        const session=await stripe.checkout.sessions.create({
            payment_method_types:['card'],
            line_items, //which product
            mode:'payment',
            success_url:'http://localhost:5173/payment-success',
            cancel_url:'http://localhost:5173/payment-failure',
        })


        //update mongodb
        let newPurchase=new purchaseModel({
            bookId,bookName,bookDesc,sellerMail,bookImage,price,discountPrice,buyerMail
        })
        await newPurchase.save()
        res.status(200).json({"session":session})
        //send respomse
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"Something went wrong in the server"})
    }
}

exports.getSoldBooksByUser=async(req,res)=>{
    try{
        //we get email from token
        let email=req.userMail
        let soldBooks=await purchaseModel.find({sellerMail:email})
        res.status(200).json(soldBooks)
    }
    catch(error){
        console.log(error)
        res.status(500).json({message:"Something went wrong in server"})
    }
}