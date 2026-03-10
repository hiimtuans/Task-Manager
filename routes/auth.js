const express=require("express")
const router=express.Router()
const db=require("../db")

router.post("/register",(req,res)=>{

 const {username,password}=req.body

 if(!username || !password){
  return res.json({message:"Please fill all fields"})
 }

 db.query(
 "SELECT * FROM users WHERE username=?",
 [username],
 (err,result)=>{

  if(result.length>0){
   return res.json({message:"Username already exists"})
  }

  db.query(
  "INSERT INTO users(username,password) VALUES(?,?)",
  [username,password],
  ()=>res.json({message:"Register successful"})
  )

 })

})

router.post("/login",(req,res)=>{

 const {username,password}=req.body

 db.query(
 "SELECT * FROM users WHERE username=? AND password=?",
 [username,password],
 (err,result)=>{

  if(result.length===0){
   return res.status(401).json({
    message:"Wrong username or password"
   })
  }

  res.json(result[0])

 })

})

module.exports=router