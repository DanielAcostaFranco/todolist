// --- Selection ---
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Initialize tasks array. Try to get data from Local Storage, or use an empty array.
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// --- Functions ---

// Function to save current state to browser's local storage
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to render (draw) the list based on data
function renderTasks() {
    // Clear current visual list before redrawing
    taskList.innerHTML = "";

    // Loop through every task in our data array
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        
        // If task.completed is true, add the CSS class for styling
        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <i class="fas ${task.completed ? 'fa-check-circle' : 'fa-circle'}"></i>
            <span class="task-text">${task.text}</span>
            <div>
                <button class="action-btn check-btn" onclick="toggleComplete(${index})">
                    <i class="fas fa-check"></i>
                </button>
                <button class="action-btn delete-btn" onclick="deleteTask(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Function to add a new task data
function addTask() {
    const text = taskInput.value.trim(); // .trim() removes empty spaces around

    if (text === "") return alert("Cannot add empty task!");

    // Create a task object with text and status
    const newTask = {
        text: text,
        completed: false
    };

    tasks.push(newTask); // Add to data array
    saveToLocalStorage(); // Save data
    renderTasks(); // Update UI
    taskInput.value = ""; // Clear input
}

// Function to delete a task based on its index
function deleteTask(index) {
    tasks.splice(index, 1); // Remove 1 item at that index
    saveToLocalStorage();
    renderTasks();
}

// Function to mark/unmark as done
function toggleComplete(index) {
    // Flip the boolean value (true becomes false, false becomes true)
    tasks[index].completed = !tasks[index].completed;
    saveToLocalStorage();
    renderTasks();
}

// --- Event Listeners ---

// Listen for the Add Button Click
addBtn.addEventListener("click", addTask);

// Listen for "Enter" key in the input box
taskInput.addEventListener("keypress", (e) => {
    if(e.key === "Enter") addTask();
});

// Initial render on page load (to show saved tasks)
renderTasks();