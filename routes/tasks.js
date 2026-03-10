const express=require("express")
const router=express.Router()
const db=require("../db")

router.get("/tasks/:user",(req,res)=>{

 db.query(
 "SELECT * FROM tasks WHERE user_id=?",
 [req.params.user],
 (err,result)=>{
  res.json(result)
 })

})

router.post("/tasks",(req,res)=>{

 const {title,user_id}=req.body

 db.query(
 "INSERT INTO tasks(title,user_id) VALUES(?,?)",
 [title,user_id],
 ()=>res.json({message:"Task added"})
 )

})

router.put("/tasks/:id",(req,res)=>{

 const {title}=req.body

 db.query(
 "UPDATE tasks SET title=? WHERE id=?",
 [title,req.params.id],
 ()=>res.json({message:"Updated"})
 )

})

router.put("/tasks/complete/:id",(req,res)=>{

 db.query(
 "UPDATE tasks SET completed = NOT completed WHERE id=?",
 [req.params.id],
 ()=>res.json({message:"Updated"})
 )

})

router.delete("/tasks/:id",(req,res)=>{

 db.query(
 "DELETE FROM tasks WHERE id=?",
 [req.params.id],
 ()=>res.json({message:"Deleted"})
 )

})

module.exports=router