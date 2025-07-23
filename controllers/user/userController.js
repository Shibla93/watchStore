

const pageNotFound=async(req,res)=>{
    try{
        res.render("error")
    }catch(error){
        res.redirect("/pageNotFound")
    }
}

const loadHomePage=async(req,res)=>{
    try {
        return res.render("home");
    } catch (error) {
        res.status(500).send("Server error")
    }
}



































module.exports={
    loadHomePage,
    pageNotFound
}