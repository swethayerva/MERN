import express from "express";
const app=express();
app.use(express.json());
app.get("/", (req,res) =>{
   res.send("hello");
    
    });

    app.post("/user",(req,res) =>{
        const data=req.body;
        res.json(data);
    });
    app.put("/put/:id",(req,res) =>{
        const id=req.params.id;
        const updatedData=req.body;
        res.json({
            message:`data with id ${id} updated successfully`,updatedData
        });
    });

    app.listen("5010",()=>{
        console.log("server is running on your port number");
    });