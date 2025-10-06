document.addEventListener('DOMContentLoaded', function () {
    const todoInput = document.getElementById('todo-input');
    const addButton = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    renderTasks();

    addButton.addEventListener('click', function () {
        const taskText = todoInput.value.trim();
        if (taskText) {
            const task = {
                id: Date.now(),
                text: taskText,
                completed: false
            }
            tasks.push(task);
            todoInput.value = '';
            saveTasks();
            renderTasks();
        }
    });

    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function renderTasks() {
        todoList.innerHTML = '';
        tasks.forEach(function (task, index) {
            const li = document.createElement('li');
            li.className = 'todo-item' + (task.completed ? ' completed' : '');
            li.innerHTML = `
                <span data-id="${task.id}" class="task-text">${task.text}</span>
                <div class="actions">
                    <button class="edit-btn">✏️</button>
                    <button class="delete-btn">🗑️</button>
                </div>
            `;
            todoList.appendChild(li);
        });
    }

    todoList.addEventListener('click', function (e) {
        const todoItem = e.target.closest('.todo-item');
        if (!todoItem) return;
        const id = Number(todoItem.querySelector('.task-text').dataset.id);
        const taskIndex = tasks.findIndex(task => task.id === id);

        if (e.target.classList.contains('edit-btn')) {
            const newText = prompt('Edit task:', tasks[taskIndex].text);
            if (newText !== null) {
                tasks[taskIndex].text = newText.trim();
                saveTasks();
                renderTasks();
            }
        } else if (e.target.classList.contains('delete-btn')) {
            tasks.splice(taskIndex, 1);
            saveTasks();
            renderTasks();
        } else if (e.target.classList.contains('task-text')) {
            tasks[taskIndex].completed = !tasks[taskIndex].completed;
            saveTasks();
            renderTasks();
        }
    });
});