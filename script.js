let tasks = [];

// تحميل البيانات أول ما الصفحة تفتح
window.onload = function () {
    let savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        tasks.forEach(task => createTaskElement(task.text, task.done));
    }
};

// إضافة تاسك
function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please write a task!");
        return;
    }

    let task = { text: taskText, done: false };
    tasks.push(task);

    saveTasks();
    createTaskElement(task.text, task.done);

    input.value = "";
}

// حفظ في LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// إنشاء عنصر في الصفحة
function createTaskElement(text, done) {
    let li = document.createElement("li");
    li.innerText = text;

    if (done) li.classList.add("done");

    // Done toggle
    li.onclick = function () {
        li.classList.toggle("done");
        updateTask(text, li.classList.contains("done"));
    };

    // زرار حذف
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "X";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function (e) {
        e.stopPropagation();
        li.classList.add("fade-out");

        setTimeout(() => {
            li.remove();
            deleteTask(text);
        }, 300);
    };

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
}

// تحديث الحالة
function updateTask(text, done) {
    tasks = tasks.map(task =>
        task.text === text ? { ...task, done: done } : task
    );
    saveTasks();
}

// حذف تاسك
function deleteTask(text) {
    tasks = tasks.filter(task => task.text !== text);
    saveTasks();
}
