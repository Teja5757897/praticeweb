const express=require("express")
const app=express()
const userRoute=require("./src/routes/home.route")
app.use("/home",userRoute)
app.listen(3000,()=>{
    console.log("Server is running")
})

module.exports=app