const taskInput = document.querySelector(".input-group input");
const addBtn = document.querySelector(".input-group button");

const searchInput = document.querySelector(".search-box input");

const taskList = document.querySelector("#task-list");

const progressBar = document.querySelector(".progress");
const progressCount = document.querySelector(".progress-count");

// localstorage
function saveTask() {
  const allTask = taskList.querySelectorAll("li");

  const tasks = [];
  allTask.forEach((li) => {
    const text = li.querySelector(".task-text").innerText;
    const completed = li.classList.contains("completed");

    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task) => {
    const listItem = document.createElement("li");

    if (task.completed) {
      listItem.classList.add("completed");
    }
    listItem.innerHTML = `
      <span class="task-text">${task.text}</span>
      <div class="actions">
        <button class="complete-btn">✔</button>
        <button class="edit-btn">✏</button>
        <button class="delete-btn">✖</button>
      </div>
    `;
    taskList.appendChild(listItem);
  });
  updateProgress();
}
loadTasks();

//  Add Task
addBtn.addEventListener("click", () => {
  let inputValue = taskInput.value.trim();

  if (inputValue !== "") {
    const listItem = document.createElement("li");

    listItem.innerHTML = `
      <span class="task-text">${inputValue}</span>
      <div class="actions">
        <button class="complete-btn">✔</button>
        <button class="edit-btn">✏</button>
        <button class="delete-btn">✖</button>
      </div>
    `;

    taskList.appendChild(listItem);
    taskInput.value = "";
    updateProgress();
    saveTask();
  }
});

//  Task Actions
taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("complete-btn")) {
    e.target.closest("li").classList.toggle("completed");
    updateProgress();
    saveTask();
  } else if (e.target.classList.contains("delete-btn")) {
    e.target.closest("li").remove();
    updateProgress();
    saveTask();
  } else if (e.target.classList.contains("edit-btn")) {
    const li = e.target.closest("li");

    // prevent multiple inputs
    if (li.querySelector("input")) return;

    const span = li.querySelector(".task-text");
    if (!span) return;

    const editInput = document.createElement("input");
    editInput.classList.add("edit-input");
    editInput.value = span.innerText.trim();

    span.replaceWith(editInput);

    editInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const newValue = editInput.value.trim();
        if (newValue === "") return;

        const newSpan = document.createElement("span");
        newSpan.classList.add("task-text");
        newSpan.innerText = newValue;

        editInput.replaceWith(newSpan);
        saveTask();
      }
    });
  }
});

// Search
searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  const allTask = taskList.querySelectorAll("li");

  allTask.forEach((listItem) => {
    const text = listItem.querySelector(".task-text").innerText.toLowerCase();

    if (text.includes(searchValue)) {
      listItem.style.display = "flex";
    } else {
      listItem.style.display = "none";
    }
  });
});

//  Progress Function
function updateProgress() {
  const allTask = taskList.querySelectorAll("li");
  const completedTask = taskList.querySelectorAll(".completed");

  const total = allTask.length;
  const completed = completedTask.length;

  const percent = total === 0 ? 0 : (completed / total) * 100;

  progressBar.style.width = `${percent}%`;
  progressCount.innerText = `${completed}/${total}`;
}
