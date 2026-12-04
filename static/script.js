const input = document.getElementById('task');
const button = document.getElementById('addBtn');
const taskList =document.getElementById("taskList");

button.addEventListener('click', function() {
    const task = input.value.trim();
    fetch('/task_data',
        {
            method:'POST', 
            headers: {'Content-Type': 'application/json'}, 
            body: JSON.stringify({task: task})
        }
    
    );
});