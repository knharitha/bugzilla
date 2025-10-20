const express=require('express')
const userController=require('../controllers/userController')
const router=express.Router()

router.post('/login',userController.loginForm)
router.get('/get',userController.getUser)
router.put('/updatePass/:email',userController.updatePassword)
router.get('/userProfile/:email',userController.getProfile)
module.exports=router