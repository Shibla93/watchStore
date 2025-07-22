const express=require("express");
const app=express();
const env=require("dotenv").config();
const dbConnect=require("./config/db")
app.use(express.json());



dbConnect()
app.listen(process.env.PORT, () => {
    console.log(" server running")
});



module.exports=app;