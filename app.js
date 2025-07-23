const express=require("express");
const app=express();
const path=require("path")
const env=require("dotenv").config();
const dbConnect=require("./config/db")

const userRouter=require("./routes/userRouter")
const adminRouter=require("./routes/adminRouter")



app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.set("view engine", "ejs");
app.set("views",[ path.join(__dirname, "views/user"),path.join(__dirname,'views/')]);
app.use(express.static(path.join(__dirname, 'public')));

app.use((err, req, res, next) => {
  console.error("Global Error Handler:", err.stack);
  const view = req.originalUrl.startsWith("/admin") ? "admin/error" : "user/error";
  res.status(500).render(view, { message: err.message || "Internal Server Error" });
});

app.use("/",userRouter);
app.use("/admin",adminRouter)
dbConnect()
app.listen(process.env.PORT, () => {
    console.log(" server running")
});



module.exports=app;