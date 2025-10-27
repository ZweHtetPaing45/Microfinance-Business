const router=require('express').Router();

const controller=require('../controller/paymentController');
const authmiddleware=require('../middlewares/authmiddleware');

router.post('/payment',authmiddleware,controller.pay);
router.post('/payList',authmiddleware,controller.payOneList);

module.exports=router;