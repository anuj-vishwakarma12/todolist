// Load tasks from LocalStorage
document.addEventListener('DOMContentLoaded', loadTasks);

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => {
    addTaskToDOM(task.text, task.completed);
  });
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  addTaskToDOM(taskText, false);
  saveTask(taskText, false);
  taskInput.value = '';
}

function addTaskToDOM(taskText, completed) {
  const li = document.createElement('li');
  li.textContent = taskText;
  if (completed) li.classList.add('done');

  li.addEventListener('click', () => {
    li.classList.toggle('done');
    updateTasks();
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // Stop li click
    li.remove();
    updateTasks();
  });

  li.appendChild(deleteBtn);
  document.getElementById('taskList').appendChild(li);
}

function saveTask(text, completed) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text, completed });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTasks() {
  const taskElements = document.querySelectorAll('#taskList li');
  const tasks = [];

  taskElements.forEach(li => {
    const text = li.firstChild.textContent;
    const completed = li.classList.contains('done');
    tasks.push({ text, completed });
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}


document.addEventListener('DOMContentLoaded', loadTasks);

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => {
    addTaskToDOM(task.text, task.completed);
  });
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  addTaskToDOM(taskText, false);
  saveTask(taskText, false);
  taskInput.value = '';
}

function addTaskToDOM(taskText, completed) {
  const li = document.createElement('li');
  if (completed) li.classList.add('done');

  // Left side: checkbox + text
  const leftDiv = document.createElement('div');
  leftDiv.className = 'left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;

  const span = document.createElement('span');
  span.className = 'text';
  span.textContent = taskText;

  checkbox.addEventListener('change', () => {
    li.classList.toggle('done');
    updateTasks();
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateTasks();
  });

  li.appendChild(leftDiv);
  li.appendChild(deleteBtn);
  document.getElementById('taskList').appendChild(li);
}

function saveTask(text, completed) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text, completed });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTasks() {
  const taskElements = document.querySelectorAll('#taskList li');
  const tasks = [];

  taskElements.forEach(li => {
    const text = li.querySelector('.text').textContent;
    const completed = li.classList.contains('done');
    tasks.push({ text, completed });
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}
