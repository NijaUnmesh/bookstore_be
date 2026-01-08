const express = require('express');
const userController=require('./controllers/userController');
const addBookController=require('./controllers/bookController');
const multerMiddleware = require('./middlewares/multerMiddleware');
const jwtAdminMiddleware = require('./middlewares/jwtAdminMiddleware');
const adminController=require('./controllers/adminController');
const jwtMiddleware = require('./middlewares/jwtMiddleware');
const jobController=require("./controllers/jobController");
const resumeMulterMiddleware = require('./middlewares/resumeMulterMiddleware');
const applicationController=require('./controllers/applicationController')
const purchaseController=require('./controllers/purchaseContoller');
const purchaseModel = require('./models/purchaseModel');

const router=new express.Router();

router.post('/registerUser',userController.registerUser)
router.post('/loginUser',userController.loginUser)
router.post('/googleAuth',userController.googleLogin)
router.post('/addBook',jwtMiddleware,multerMiddleware.array('uploadedImages'),addBookController.addBookController)
router.get('/getAllBooks',jwtMiddleware,addBookController.getAllBooks)
router.get('/getLimitedBooks',addBookController.getLimitedBooks)
router.get('/:id/getSingleBook',jwtMiddleware,addBookController.getSingleBook)
router.patch('/:id/updateProfile',jwtMiddleware,multerMiddleware.single('profilePic'),userController.updateProfile)
router.get('/getAllUsers',jwtAdminMiddleware,adminController.getAllUsers)
router.post('/addJob',jwtAdminMiddleware,jobController.addJobController)
router.get('/getAllJobs',jobController.getAllJobs)
router.delete('/:id/deleteJob',jwtAdminMiddleware,jobController.deleteJob)
router.post('/applyJob',resumeMulterMiddleware.single('resume'),applicationController.applyJobController)
router.get('/getAllJobApplications',jwtAdminMiddleware,applicationController.getAllApplications)
router.post('/makePayment',jwtMiddleware,purchaseController.buyBook)
router.get('/getSoldBooksByUser',jwtMiddleware,purchaseController.getSoldBooksByUser)

module.exports=router
