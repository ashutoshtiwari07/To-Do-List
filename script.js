//SELECT ELEMENTS
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

//LOAD EXISTING TASKS
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//DISPLAY TASKS
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <strong>${index + 1}.</strong>
      <span>${task.text}</span>
      <div>
        <button class="done-btn" onclick="toggleComplete(${index})">✓</button>
        <button class="delete-btn" onclick="deleteTask(${index})">✗</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

//ADD TASK
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return alert("Please enter a task!");

  tasks.push({ text, completed: false });
  taskInput.value = "";
  renderTasks();
}

// DELETE TASK
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

//MARK AS DONE
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

//EVENT LISTENERS
addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

//INITIAL RENDER
renderTasks();
