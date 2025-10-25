const express = require("express");
const router=express.Router();
module.exports=router;
const URL=require('../models/url')
router.get('/', async (req,res)=>{
    const allurls= await URL.find({})
    return res.render("home",{
        urls:allurls
    })
})
