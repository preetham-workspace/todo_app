const input = document.getElementById('task');
const form = document.getElementById('taskForm');
const taskList =document.getElementById("taskList");
const editModal = document.getElementById('editModal');

form.addEventListener('submit', async function(event) {
    if (input.value.trim() !== '') {
        event.preventDefault();
        const task = input.value.trim();
        const response = await fetch('/add_task_to_db',
            {
                method:'POST', 
                headers: {'Content-Type': 'application/json'}, 
                body: JSON.stringify({task: task})
            }     
        );
        const result = await response.json();
        console.log(result);
        addTaskToList(result.tasks);
        input.value = '';
    }
    else {
        event.preventDefault();
        alert('Please enter a task before adding.');
    }
});

taskList.addEventListener('click', async function(event) {
    if (event.target.classList.contains('deleteBtn')) {
        const taskItem = event.target.closest('.taskItem');
        const taskId = taskItem.dataset.id;
        const response = await fetch(`/delete_task_from_db/${taskId}`, {
            method: 'DELETE'
        });
        const result = await response.json();
        console.log(result);
        taskItem.remove();
    }
    else if (event.target.classList.contains('editBtn')) {
        const taskItem = event.target.closest('.taskItem');
        const taskId = taskItem.dataset.id;
        const taskContent = taskItem.querySelector('.taskContent');
        const newTask = prompt('Edit task:', taskContent.textContent);
        if (newTask !== null) {
            const response = await fetch(`/edit_task_in_db/${taskId}`, {
                method: 'PUT',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({task: newTask})
            });
            const result = await response.json();
            console.log(result);
            taskItem.querySelector('.taskContent').textContent = newTask;
            addTaskToList(result.tasks);
        }
    }
    else if (event.target.type === 'checkbox') {
        const taskItem = event.target.closest('.taskItem');
        const taskId = taskItem.dataset.id;
        const isChecked = event.target.checked;
        const response = await fetch(`/toggle_task_completion/${taskId}`, {
            method: 'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({completed: isChecked})
        });
        const result = await response.json();
        console.log(result);
        addTaskToList(result.tasks);
    }
});


function addTaskToList(tasks) {
    taskList.innerHTML = '';
    for (const task of tasks) {
        const taskItem = document.createElement('div');
        taskItem.className = 'taskItem';
        taskItem.dataset.id = task._id;

        const taskContent = document.createElement('label');
        taskContent.className = 'taskContent';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;

        const taskName = document.createElement('span');
        taskName.textContent = task.task;

        const taskActions = document.createElement('div');
        taskActions.className = 'taskActions';

        const editButton = document.createElement('button');
        editButton.className = 'editBtn';
        editButton.type = 'button';
        editButton.textContent = 'Edit';

        const deleteButton = document.createElement('button');
        deleteButton.className = 'deleteBtn';
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';

        taskContent.append(checkbox, taskName);
        taskActions.append(editButton, deleteButton);
        taskItem.append(taskContent, taskActions);
        taskList.appendChild(taskItem);
    }
}