const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filterStatus = document.getElementById("filterStatus");
const sortDate = document.getElementById("sortDate");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let editIndex = null;

function renderTasks() {
  let filteredTasks = [...tasks];

  // Filter by status
  const filter = filterStatus.value;
  if (filter === "completed") {
    filteredTasks = filteredTasks.filter((t) => t.completed);
  } else if (filter === "pending") {
    filteredTasks = filteredTasks.filter((t) => !t.completed);
  }

  // Sort by date
  if (sortDate.value === "asc") {
    filteredTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  } else if (sortDate.value === "desc") {
    filteredTasks.sort((a, b) => new Date(b.dueDate) - new Date(a.dueDate));
  }

  taskList.innerHTML = "";
  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
          <div class="task-header">
            <strong>${task.title}</strong>
            <span class="task-category">📅 ${task.dueDate} | ${
      task.category
    }</span>
          </div>
          <div class="actions">
            <button onclick="toggleComplete(${index})">${
      task.completed ? "Undo" : "Complete"
    }</button>
            <button onclick="editTask(${index})">Edit</button>
            <button class="delete" onclick="deleteTask(${index})">Delete</button>
          </div>
        `;
    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const category = document.getElementById("category").value;

  if (!title || !dueDate) return alert("Please enter all details.");

  const newTask = { title, dueDate, category, completed: false };

  if (editIndex === null) {
    tasks.push(newTask);
  } else {
    tasks[editIndex] = newTask;
    editIndex = null;
  }

  form.reset();
  renderTasks();
});

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    renderTasks();
  }
}

function editTask(index) {
  const t = tasks[index];
  document.getElementById("taskTitle").value = t.title;
  document.getElementById("dueDate").value = t.dueDate;
  document.getElementById("category").value = t.category;
  editIndex = index;
}

filterStatus.addEventListener("change", renderTasks);
sortDate.addEventListener("change", renderTasks);

renderTasks();
