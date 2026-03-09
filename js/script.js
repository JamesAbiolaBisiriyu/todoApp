// Get DOM elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const clearCompletedBtn = document.getElementById('clear-completed');
const filters = document.getElementById('filters');
const darkModeBtn = document.getElementById('dark-mode-btn');

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

// Load dark mode preference
let isDarkMode = localStorage.getItem('darkMode') === 'true';
if (isDarkMode) {
    document.body.classList.add('dark-mode');
    darkModeBtn.textContent = '☀️ Light Mode';
}

// Render tasks
function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        if (shouldShow(task)) {
            const li = document.createElement('li');
            li.className = task.completed ? 'completed' : '';
            li.setAttribute('data-index', index);
            li.setAttribute('tabindex', '0');
            
            li.innerHTML = `
                <span class="task-text">${task.text}</span>
                <div>
                    <button class="complete-btn" data-index="${index}">Complete</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
            
            todoList.appendChild(li);
        }
    });
}

function shouldShow(task) {
    if (currentFilter === 'all') return true;
    if (currentFilter === 'active') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
}

// Add new task
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        saveTasks();
        renderTasks();
        todoInput.value = '';
    }
});

// Handle complete and delete
todoList.addEventListener('click', (e) => {
    const index = e.target.dataset.index;
    if (e.target.classList.contains('complete-btn')) {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    } else if (e.target.classList.contains('delete-btn')) {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
});

// Clear completed tasks
clearCompletedBtn.addEventListener('click', () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
});

// Filter tasks
filters.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
        setActiveFilter(e.target);
        currentFilter = e.target.dataset.filter;
        renderTasks();
    }
});

function setActiveFilter(activeBtn) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    activeBtn.classList.add('active');
}

// Dark mode toggle
darkModeBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    darkModeBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    localStorage.setItem('darkMode', isDarkMode);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Delete' && document.activeElement.tagName === 'LI') {
        const index = parseInt(document.activeElement.dataset.index);
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    }
});

// Save to localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Initial render
renderTasks();