// Step 1: DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

const allBtn = document.getElementById('allBtn');
const activeBtn = document.getElementById('activeBtn');
const completedBtn = document.getElementById('completedBtn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const markAllBtn = document.getElementById('markAll');

// Step 2: Arrays
let tasks = [];
let filteredTasks = [];
let currentFilter = 'All';

// Step 4: Show Tasks
function showTasks() {
  taskList.innerHTML = '';

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<p>Your to-do list is empty</p>';
    return;
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;

    checkbox.addEventListener('change', () => {
      toggleTask(task.id);
    });

    const span = document.createElement('span');
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add('completed');
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', () => {
      deleteTask(task.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });

  updateTaskCount();
}

// Step 6: Toggle Task
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  applyFilter();
}

// Step 7: Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  applyFilter();
}

// Step 9: Task Counter
function updateTaskCount() {
  const activeTasks = tasks.filter(task => !task.completed);
  taskCount.textContent = `Active Tasks: ${activeTasks.length}`;
}

// Step 10: Filtering
function applyFilter() {
  if (currentFilter === 'Active') {
    filteredTasks = tasks.filter(task => !task.completed);
  } else if (currentFilter === 'Completed') {
    filteredTasks = tasks.filter(task => task.completed);
  } else {
    filteredTasks = [...tasks];
  }

  showTasks();
}

// Step 11: Local Storage
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const storedTasks = localStorage.getItem('tasks');
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
  }
  applyFilter();
}

// Step 3 + 5: Add Task
function addTask() {
  const text = taskInput.value.trim();

  if (text === '') return;

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks.push(newTask);
  taskInput.value = '';

  saveTasks();
  applyFilter();
}

addTaskBtn.addEventListener('click', addTask);

// Step 8: Enter Key
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

// Filter Buttons
allBtn.addEventListener('click', () => {
  currentFilter = 'All';
  applyFilter();
});

activeBtn.addEventListener('click', () => {
  currentFilter = 'Active';
  applyFilter();
});

completedBtn.addEventListener('click', () => {
  currentFilter = 'Completed';
  applyFilter();
});

// Clear Completed
clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  applyFilter();
});

// Mark All
markAllBtn.addEventListener('click', () => {
  tasks = tasks.map(task => ({ ...task, completed: true }));
  saveTasks();
  applyFilter();
});

// DOM Load
document.addEventListener('DOMContentLoaded', loadTasks);