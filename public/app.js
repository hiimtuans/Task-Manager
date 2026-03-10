let currentUser=null

function showMessage(msg){
document.getElementById("message").innerText=msg
}

async function register(){

const username=document.getElementById("username").value
const password=document.getElementById("password").value

const res=await fetch("/api/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({username,password})
})

const data=await res.json()

showMessage(data.message)

}

async function login(){

const username=document.getElementById("username").value
const password=document.getElementById("password").value

const res=await fetch("/api/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({username,password})
})

if(!res.ok){

const data=await res.json()

showMessage(data.message)

return
}

const user=await res.json()

currentUser=user.id

document.getElementById("auth").style.display="none"
document.getElementById("dashboard").style.display="block"

loadTasks()

}

async function loadTasks(){

const res=await fetch("/api/tasks/"+currentUser)
const tasks=await res.json()

const list=document.getElementById("taskList")

list.innerHTML=""

tasks.forEach(task=>{

const div=document.createElement("div")

div.className="task"

if(task.completed){
div.classList.add("done")
}

div.innerHTML=`

<span>${task.title}</span>

<div>

<button onclick="completeTask(${task.id})">✓</button>
<button onclick="editTask(${task.id})">Edit</button>
<button onclick="deleteTask(${task.id})">X</button>

</div>

`

list.appendChild(div)

})

}

async function addTask(){

const title=document.getElementById("taskText").value

await fetch("/api/tasks",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({title,user_id:currentUser})
})

document.getElementById("taskText").value=""

loadTasks()

}

async function deleteTask(id){

await fetch("/api/tasks/"+id,{method:"DELETE"})

loadTasks()

}

async function editTask(id){

const title=prompt("Edit task")

await fetch("/api/tasks/"+id,{
method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({title})
})

loadTasks()

}

async function completeTask(id){

await fetch("/api/tasks/complete/"+id,{method:"PUT"})

loadTasks()

}

function logout(){

location.reload()

}