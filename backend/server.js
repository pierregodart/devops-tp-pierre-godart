const express=require("express");
const app=express();
app.use(express.json());
let tasks=[];let id=1;
app.use(express.static("public"));
app.get("/api/tasks",(req,res)=>res.json(tasks));
app.post("/api/tasks",(req,res)=>{
 const t={id:id++,title:req.body.title||"Nouvelle tâche",done:false};
 tasks.push(t);res.status(201).json(t);
});
app.put("/api/tasks/:id",(req,res)=>{
 const task=tasks.find(x=>x.id==req.params.id);
 if(!task) return res.sendStatus(404);
 task.done=!task.done;res.json(task);
});
app.delete("/api/tasks/:id",(req,res)=>{
 tasks=tasks.filter(x=>x.id!=req.params.id);
 res.sendStatus(204);
});
app.listen(3000,()=>console.log("Running on 3000"));