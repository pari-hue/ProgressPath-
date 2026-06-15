const taskList = document.getElementById("taskList");

const quotes = [
    "Progress, not perfection.",
    "Small steps every day.",
    "Consistency beats intensity.",
    "Keep going. You're getting there.",
    "Today's effort is tomorrow's success.",
    "One task at a time.",
    "Focus on progress, not speed."
];

// Load everything on start
loadName();
loadTasks();
updateProgress();

// ---------------- NAME SYSTEM ----------------

function saveName() {
    const name = document.getElementById("nameInput").value;

    if (name.trim() === "") return;

    localStorage.setItem("username", name);

    document.getElementById("username").textContent = "✨ " + name;

    document.getElementById("nameInput").value = "";
}

function loadName() {
    const savedName = localStorage.getItem("username");

    if (savedName) {
        document.getElementById("username").textContent = "✨ " + savedName;
    }
}

// ---------------- QUOTES ----------------

document.getElementById("quote").textContent =
    quotes[Math.floor(Math.random() * quotes.length)];

// ---------------- TASKS ----------------

function addTask() {
    const input = document.getElementById("taskInput");
    const dueDate = document.getElementById("dueDate").value;

    if (input.value.trim() === "") return;

    createTask(input.value, false, dueDate);

    saveTasks();
    updateProgress();

    input.value = "";
    document.getElementById("dueDate").value = "";
}

function createTask(text, completed, dueDate) {

    const li = document.createElement("li");

    const span = document.createElement("span");

    let displayText = text;

    if (dueDate) {
        displayText += " 📅 " + dueDate;
    }

    span.textContent = displayText;

    if (completed) {
        li.classList.add("completed");
    }

    colorTaskByDate(li, dueDate);

    span.onclick = function () {

        li.classList.toggle("completed");

        if (li.classList.contains("completed")) {
            celebrate();
        }

        saveTasks();
        updateProgress();
    };

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "❌";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {
        li.remove();
        saveTasks();
        updateProgress();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

// ---------------- DATE COLORS ----------------

function colorTaskByDate(li, dueDate) {

    if (!dueDate) return;

    const today = new Date().toISOString().split("T")[0];

    if (dueDate < today) {
        li.style.borderLeft = "6px solid red";
    }
    else if (dueDate === today) {
        li.style.borderLeft = "6px solid gold";
    }
    else {
        li.style.borderLeft = "6px solid green";
    }
}

// ---------------- SAVE / LOAD TASKS ----------------

function saveTasks() {

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {

        const text = li.querySelector("span").textContent;
        const completed = li.classList.contains("completed");

        tasks.push({ text, completed });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTask(task.text, task.completed, "");
    });
}

// ---------------- PROGRESS ----------------

function updateProgress() {

    const total = document.querySelectorAll("#taskList li").length;
    const completed = document.querySelectorAll("#taskList .completed").length;

    document.getElementById("progress").textContent =
        `${completed}/${total} Tasks Done`;
}

// ---------------- CELEBRATION POPUP ----------------

function celebrate() {

    const popup = document.createElement("div");

    const messages = [
        "🎉 Great Job!",
        "✨ Amazing!",
        "🔥 Keep Going!",
        "🚀 Progress Made!",
        "🌸 Well Done!"
    ];

    popup.innerHTML = `
        <h1>🎉</h1>
        <h2>${messages[Math.floor(Math.random() * messages.length)]}</h2>
    `;

    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";

    popup.style.background = "white";
    popup.style.padding = "40px";
    popup.style.borderRadius = "25px";

    popup.style.boxShadow = "0 0 30px rgba(0,0,0,0.2)";
    popup.style.textAlign = "center";
    popup.style.zIndex = "9999";

    popup.style.animation = "popupAnim 0.4s ease";

    document.body.appendChild(popup);

    setTimeout(() => {
        popup.remove();
    }, 2000);
}