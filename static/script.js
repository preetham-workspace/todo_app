const input = document.getElementById('task');
const form = document.getElementById('taskForm');
const taskList =document.getElementById("taskList");


form.addEventListener('submit', async function(event) {
    if (input.value.trim() !== '') {
        event.preventDefault();
        const task = input.value.trim();
        const response = await fetch('/task_data',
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


function addTaskToList(tasks) {
    taskList.innerHTML = '';
    for (const task of tasks) {
        const li = document.createElement('li');
        li.textContent = task.task;
        taskList.appendChild(li);
    }
}