const todo = document.querySelector("#todo");
const progress = document.querySelector("#Progress");
const done = document.querySelector("#Done");
const taskcol = document.querySelectorAll(".task-col");
const tasks = document.querySelectorAll(".task");

tasks.forEach(task=>{
    task.addEventListener("dragstart",(e)=>{
        console.log(e)
    })
})