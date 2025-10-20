const express=require('express')

const paymentController=require('../controllers/paymentController')

const router=express.Router()

router.get('/getBug/:bugId',paymentController.getBugsheetById)
router.post('/pay',paymentController.processPayment)

router.post('/make',paymentController.makePayment)
router.get('/paymentDetails',paymentController.getPaymentDetails)
module.exports=router;