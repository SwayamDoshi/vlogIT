const express = require('express');

const router = express.Router();

//middleware
const {requireSignin} = require('../middlewares');

//controllers folder have the router functon in the vlogger.js of controllers folder
const { makeVlogger,getAccountStatus,currentVlogger,vloggerCourses,studentCount,vloggerBalance,vloggerPayoutSettings,adminBalance } =  require('../controllers/vlogger');

router.post('/make-vlogger',requireSignin,makeVlogger);
router.post('/get-account-status',requireSignin,getAccountStatus);
router.get('/current-vlogger',requireSignin,currentVlogger);
router.get('/vlogger-courses',requireSignin,vloggerCourses);

router.post(`/vlogger/student-count`,requireSignin,studentCount);

router.get('/vlogger/balance',requireSignin,vloggerBalance);

router.get('/admin-balance',requireSignin,adminBalance);

router.get('/vlogger/payout-settings',requireSignin,vloggerPayoutSettings);


module.exports =router;