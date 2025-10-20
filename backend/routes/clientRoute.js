const express=require('express')
const clientController=require('../controllers/clientController')

const router=express.Router()


router.get('/viewClient',clientController.getClient)
router.post('/addClient',clientController.addClient)
router.get('/~/:id',clientController.editClient)
router.put('/updateClient/:id',clientController.updateClient)

router.delete('/delClient/:id',clientController.deleteClient)
router.get('/loggedIn',clientController.getLoggedInClient)
router.get('/count',clientController.getCounts)

module.exports=router