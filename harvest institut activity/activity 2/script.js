let taskInput = document.querySelector("#taskInput")
let addBtn = document.querySelector("#addBtn")
let taskList = document.querySelector("#taskList")

addBtn.addEventListener("click", function(){

    let li = document.createElement("li")
    li.textContent = taskInput.value
    taskList.appendChild(li)
    taskInput.value = ""
})