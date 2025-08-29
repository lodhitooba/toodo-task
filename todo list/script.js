window.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput  = document.getElementById("dateInput");
  const taskList   = document.getElementById("taskList");
  const addBtn     = document.getElementById("addBtn");

  addBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });

  loadTasks();

  function addTask() {
    const taskText = taskInput.value.trim();
    const dueDate  = dateInput.value;

    if (!taskText || !dueDate) {
      alert("Please enter a task and select a date.");
      return;
    }

    const task = { text: taskText, date: dueDate };

    createTaskElement(task);
    saveTask(task);

    taskInput.value = "";
    dateInput.value = "";
  }

  function createTaskElement(task) {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";
    taskDiv.innerHTML = `
      <div class="task-info">
        <span class="task-title">${task.text}</span>
        <small>Due: ${task.date}</small>
      </div>
      <button class="delete-btn" aria-label="Delete task">×</button>
    `;

    // delete handler
    taskDiv.querySelector(".delete-btn").addEventListener("click", () => {
      taskList.removeChild(taskDiv);
      deleteTask(task);
    });

    taskList.appendChild(taskDiv);
  }

  function saveTask(task) {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks.forEach(createTaskElement);
  }

  function deleteTask(taskToDelete) {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    tasks = tasks.filter(
      (t) => !(t.text === taskToDelete.text && t.date === taskToDelete.date)
    );
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
