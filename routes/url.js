const express =require("express");
const {handleGenerateNewShortURL,handleGetAnalytics,handleShorterId}=require('../controller/url')
const router=express.Router();
router.post('/',handleGenerateNewShortURL)
router.get('/:shortId',handleShorterId)

router.get('/analytics/:shortId',handleGetAnalytics)
module.exports=router;
