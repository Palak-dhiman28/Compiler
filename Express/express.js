const express=require("express");
const app=express();

app.get("/", (req,res)=> {
     res.sendFile(__dirname+"/login.html")
})
app.use(express.json());

app.post("/login",(req,res)=> {
     const name=req.body.name;
     const password=req.body.password;

     if(name=="palak" && password=="123")
     {
        res.json({"message" : "Login successfully"});
     }
     else{
        res.json({"message" : "Invalid User"});
     }
})

app.listen(4500,()=>{
    console.log("Server is running");
})