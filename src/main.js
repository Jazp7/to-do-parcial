import './style.css'

let tasks = [];
const taskForm = document.getElementById("task-form");
const subjectInput = document.getElementById("subject");
const activityInput = document.getElementById("activity");
const dueDateInput = document.getElementById("dueDate");
const taskTableBody = document.querySelector("#task-table tbody");
const STORAGE_KEY = "student-todo-list";
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function loadTasks() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      tasks = JSON.parse(stored);
    } catch (e) {
      console.error("Error loading tasks", e);
      tasks = [];
    }
  }
}
function renderTasks() {
  taskTableBody.innerHTML = "";
  tasks.forEach((task, index) => {
    const row = document.createElement("tr");
    const statusClass = task.status === "Completada" ? "status-completed" : "status-pending";
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.subject}</td>
      <td>${task.activity}</td>
      <td>${task.dueDate}</td>
      <td class="${statusClass}">${task.status}</td>
      <td>
        <button class="complete-btn" data-id="${task.id}">
          ${task.status === "Completada" ? "Desmarcar" : "Completar"}
        </button>
        <button class="delete-btn" data-id="${task.id}">Eliminar</button>
      </td>
    `;
    taskTableBody.appendChild(row);
  });
}
function addTask(e) {
  e.preventDefault();
  const subject = subjectInput.value.trim();
  const activity = activityInput.value.trim();
  const dueDate = dueDateInput.value;
  if (!subject || !activity) {
    alert("Por favor complete la materia y la actividad.");
    return;
  }
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const inputDate = /* @__PURE__ */ new Date(dueDate + "T00:00:00");
  if (inputDate < today) {
    alert("La fecha de entrega no puede ser en el pasado.");
    return;
  }
  const newTask = {
    id: Date.now(),
    subject,
    activity,
    dueDate,
    status: "Pendiente"
  };
  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskForm.reset();
}
function handleTaskAction(e) {
  const target = e.target;
  const idStr = target.getAttribute("data-id");
  if (!idStr) return;
  const id = Number(idStr);
  if (target.classList.contains("delete-btn")) {
    if (confirm("¿Seguro que deseas eliminar esta tarea?")) {
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks();
      renderTasks();
    }
  } else if (target.classList.contains("complete-btn")) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.status = task.status === "Completada" ? "Pendiente" : "Completada";
      saveTasks();
      renderTasks();
    }
  }
}
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  renderTasks();
  taskForm.addEventListener("submit", addTask);
  taskTableBody.addEventListener("click", handleTaskAction);
});
