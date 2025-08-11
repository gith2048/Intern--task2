const tasks = []
let currentFilter = "all"

document.getElementById("taskInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask()
  }
})

document.getElementById("addBtn").addEventListener("click", addTask)

document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"))
    e.target.classList.add("active")

    currentFilter = btn.dataset.filter
    renderTasks(currentFilter)
  })
})

function addTask() {
  const input = document.getElementById("taskInput")
  const text = input.value.trim()
  if (text) {
    tasks.push({
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date(),
    })
    input.value = ""
    renderTasks(currentFilter)

    showNotification("Task added successfully!")
  }
}

function renderTasks(filter = "all") {
  const list = document.getElementById("taskList")
  list.innerHTML = ""

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed
    if (filter === "incompleted") return !task.completed
    return true // 'all'
  })

  if (filteredTasks.length === 0) {
    list.innerHTML = '<p style="color: white; opacity: 0.7;">No tasks to show</p>'
    return
  }

  filteredTasks.forEach((task, originalIndex) => {
    const taskIndex = tasks.findIndex((t) => t.id === task.id)

    const taskDiv = document.createElement("div")
    taskDiv.className = "task" + (task.completed ? " completed" : "")

    taskDiv.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="complete-btn" onclick="completeTask(${taskIndex})" ${task.completed ? "disabled" : ""}>
          ${task.completed ? "Completed" : "Complete"}
        </button>
        <button class="delete-btn" onclick="deleteTask(${taskIndex})">Delete</button>
      </div>
    `
    list.appendChild(taskDiv)
  })
}

function completeTask(index) {
  if (tasks[index] && !tasks[index].completed) {
    tasks[index].completed = true
    renderTasks(currentFilter)
    showNotification("Task completed!")
  }
}

function deleteTask(index) {
  if (tasks[index]) {
    tasks.splice(index, 1)
    renderTasks(currentFilter)
    showNotification("Task deleted!")
  }
}

function showNotification(message) {
  const notification = document.createElement("div")
  notification.textContent = message
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background-color: #333;
    color: white;
    padding: 10px 20px;
    border-radius: 4px;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s;
  `

  document.body.appendChild(notification)

  // Fade in
  setTimeout(() => (notification.style.opacity = "1"), 10)

  // Remove after 2 seconds
  setTimeout(() => {
    notification.style.opacity = "0"
    setTimeout(() => document.body.removeChild(notification), 300)
  }, 2000)
}

document.addEventListener("DOMContentLoaded", () => {
  renderTasks("all")
})
