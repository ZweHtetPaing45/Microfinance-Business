const router=require('express').Router();

const controller=require('../controller/borrowerController');
const authmiddleware=require('../middlewares/authmiddleware');

router.post('/borrower',authmiddleware,controller.borr);
router.get('/allBorrower', authmiddleware,controller.getALLBorrower);

module.exports=router;