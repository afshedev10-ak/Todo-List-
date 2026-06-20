const taskInput = document.getElementById("taskInput");
const categorySelect = document.getElementById("categorySelect");
const prioritySelect = document.getElementById("prioritySelect");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("tasklist");

const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");
const filterPriority = document.getElementById("filterPriority");
const filterStatus = document.getElementById("filterStatus");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressCount = document.getElementById("progressCount");

const themeToggle = document.getElementById("themeToggle");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveSettings() {
    const settings = {
        theme: document.body.classList.contains("dark") ? "dark" : "light",
        search: searchInput.value,
        filterCategory: filterCategory.value,
        filterPriority: filterPriority.value,
        filterStatus: filterStatus.value
    };
    localStorage.setItem("settings", JSON.stringify(settings));
}

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem("settings"));
    if (!settings) return;

    if (settings.theme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
    }
    if (settings.search) searchInput.value = settings.search;
    if (settings.filterCategory) filterCategory.value = settings.filterCategory;
    if (settings.filterPriority) filterPriority.value = settings.filterPriority;
    if (settings.filterStatus) filterStatus.value = settings.filterStatus;
}


function renderTasks() {
    taskList.innerHTML = "";

    const searchTerm = searchInput.value.trim().toLowerCase();
    const catFilter = filterCategory.value;
    const prioFilter = filterPriority.value;
    const statusFilter = filterStatus.value;

    const visibleTasks = tasks.filter(task => {
        const matchesSearch = task.text.toLowerCase().includes(searchTerm);
        const matchesCategory = catFilter === "all" || task.category === catFilter;
        const matchesPriority = prioFilter === "all" || task.priority === prioFilter;
        const matchesStatus =
            statusFilter === "all" ||
            (statusFilter === "completed" && task.completed) ||
            (statusFilter === "active" && !task.completed);

        return matchesSearch && matchesCategory && matchesPriority && matchesStatus;
    });

    if (visibleTasks.length === 0) {
        const emptyMsg = document.createElement("li");
        emptyMsg.className = "empty-message";
        emptyMsg.textContent = tasks.length === 0
            ? "No tasks yet. Add one above!"
            : "No tasks match your search/filters.";
        taskList.appendChild(emptyMsg);
    } else {
        visibleTasks.forEach(task => {
            taskList.appendChild(buildTaskElement(task));
        });
    }

    updateProgress();
}

function buildTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task-item";
    if (task.completed) li.classList.add("completed");

    const leftWrap = document.createElement("div");
    leftWrap.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleComplete(task.id));

    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = task.text;

    const badgeWrap = document.createElement("div");
    badgeWrap.className = "badge-wrap";

    const categoryBadge = document.createElement("span");
    categoryBadge.className = `badge category-badge category-${task.category.toLowerCase()}`;
    categoryBadge.textContent = task.category;

    const priorityBadge = document.createElement("span");
    priorityBadge.className = `badge priority-badge priority-${task.priority.toLowerCase()}`;
    priorityBadge.textContent = task.priority;

    badgeWrap.appendChild(categoryBadge);
    badgeWrap.appendChild(priorityBadge);

    leftWrap.appendChild(checkbox);
    leftWrap.appendChild(textSpan);
    leftWrap.appendChild(badgeWrap);


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(leftWrap);
    li.appendChild(deleteBtn);

    return li;
}


function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert("Please enter a task");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        category: categorySelect.value,
        priority: prioritySelect.value,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}

function toggleComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}


function updateProgress() {
    const total = tasks.length;
    const completedCount = tasks.filter(t => t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completedCount / total) * 100);

    progressBar.style.width = percent + "%";
    progressText.textContent = `${percent}% complete`;
    progressCount.textContent = `${completedCount} / ${total} tasks`;
}


function toggleTheme() {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
    saveSettings();
}


addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});

searchInput.addEventListener("input", () => {
    renderTasks();
    saveSettings();
});
filterCategory.addEventListener("change", () => {
    renderTasks();
    saveSettings();
});
filterPriority.addEventListener("change", () => {
    renderTasks();
    saveSettings();
});
filterStatus.addEventListener("change", () => {
    renderTasks();
    saveSettings();
});

themeToggle.addEventListener("click", toggleTheme);

loadSettings();
renderTasks();
