const express=require("express")
const cors=require("cors")

const authRoutes=require("./routes/auth")
const taskRoutes=require("./routes/tasks")

const app=express()

app.use(cors())
app.use(express.json())
app.use(express.static("public"))

app.use("/api",authRoutes)
app.use("/api",taskRoutes)

app.listen(3000,()=>{
 console.log("Server running http://localhost:3000")
})