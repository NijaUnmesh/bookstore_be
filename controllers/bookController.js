const { single } = require("../middlewares/multerMiddleware");
const bookModel = require("../models/bookModel");

exports.addBookController = async (req, res) => {
    try {

        let { title, author, price, abstract, noOfPages, imageURL, discountPrice, publisher, language, category, isbn } = req.body
        //usermail
        let userMail = req.userMail
     

        //console.log(isbn)
   

        let uploadedImages = req.files.map((eachFile) => eachFile.filename)


        let existingBook = await bookModel.findOne({ title: title })
        if (existingBook) {
            res.status(409).json({ message: "Book with this title  already existed" })
        }
        else {
            //logic to add book
            let newBook = new bookModel({
                title,
                author,
                price, 
                abstract, 
                noOfPages, 
                imageURL, 
                discountPrice, 
                publisher, 
                language, category,
                isbn, 
                uploadedImages, 
                userMail
            })

            await newBook.save()
            res.status(201).json({message:"successfully ceated",newBook})
        }
    }
    catch (error) {
        res.status(500).json({ message: "Server Error" })
        console.log(error)
    }
}
exports.getAllBooks = async (req, res) => {
    try {
         let searchKey=req.query.search 
         let searchQuery={
            title:{
                $regex : searchKey,
                $options: 'i'
            }
         }
         let AllBooks= await bookModel.find(searchQuery)
         res.status(200).json({message:"Book list is here",AllBooks})
        }
    catch (error) {
        res.status(500).json({ message: "error occured in server" })
    }
}
//getLimitedBooks
exports.getLimitedBooks=async(req,res)=>{
    try{
        let limitedBooks=await bookModel.find().limit(6)
        res.status(200).json({message:"limited book data fetched successfully",limitedBooks})
    }
    catch(error){
        res.status(500).json({message:"Server error while fetching limited books"})
    }
}
exports.getSingleBook=async(req,res)=>{
    try{
        let {id}=req.params
        let singleBook=await bookModel.findById({_id:id})
        res.status(200).json(singleBook)
    }
    catch(error){
        res.status(500).json({message:"error occured in server"})
        console.log(error)
    }
}