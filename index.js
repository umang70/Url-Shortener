const express=require('express');
const urlRoute=require('./routes/url')
const {connectToMongoDB}= require('./connect')
const path=require("path");
const URL=require('./models/url')
const app=express();
const Port=3005
const staticRoute=require('./routes/staticRouter')
connectToMongoDB('add database connection string').then(()=>console.log("connected mongodb"))
app.set("view engine","ejs")
app.set("views",path.resolve('./views'))
app.use(express.json())
app.use(express.urlencoded({extended:false}))


app.use('/url',urlRoute)
app.use('/',staticRoute);



app.listen(Port,()=>console.log("started"))
