
let input = document.getElementById("input");
let btn = document.getElementById("btn");
let tasklist = document.getElementById("tasklist");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function createTaskElement(taskText) {
  let li = document.createElement("li");
  li.classList.add(
    "flex",
    "justify-between",
    "items-center",
    "bg-slate-100",
    "px-3",
    "py-2",
    "rounded-lg",
    "hover:bg-slate-200",
    "transition"
  );

  li.textContent = taskText;


  let del = document.createElement("button");
  del.textContent = "DEL";
  del.classList.add("text-red-400", "font-bold");
  li.appendChild(del);


  del.addEventListener("click", () => {
    li.remove();
    tasks = tasks.filter((t) => t !== taskText);
    saveTasks();
  });

 
  li.addEventListener("click", (e) => {
    
    if (e.target.tagName === "BUTTON") return;
    li.classList.toggle("line-through");
  });

  tasklist.appendChild(li);
}


btn.addEventListener("click", () => {
  let value = input.value.trim();
  if (value === "") return;

  tasks.push(value);
  saveTasks();
  createTaskElement(value); 

  input.value = ""; 
});

window.addEventListener("load", () => {
  tasks.forEach((task) => {
    createTaskElement(task);
  });
});


