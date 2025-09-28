const express=require('express');
const authController=require('../controllers/auth.controllers');
const router=express.Router();

router.post('/users/register',authController.registerUser);
router.post('/users/login',authController.loginUser);
router.get('/users/logout',authController.logoutUser);
//food partner
router.post('/foodpartners/register',authController.registerFoodPartner);
router.post('/foodpartners/login',authController.loginFoodPartner);
router.get('/foodpartners/logout',authController.logoutFoodPartnerUser);
module.exports=router;