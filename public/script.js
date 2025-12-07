$(document).ready(function() {
    loadTasks();
    $('#addTaskBtn').click(function(){
        addTask();
    });

$('#taskInput').keypress(function(e){
    if(e.which === 13) {
        addTask();
    }
});

function loadTasks() {
    $.ajax({
        url: '/api/tasks',
        method: 'GET',
        success: function(tasks){
            displayTasks(tasks);
        },
        error: function(error){
            console.error('Error loading tasks:', error);

        }
    });
}


function displayTasks(tasks) {
    $('#taskList').empty();

    tasks.forEach(function(task){
        const taskItem = $('<li>').addClass('task-item');
        const taskText = $('<span>').addClass('task-text').text(task.text);
        const deleteBtn = $('<button>').addClass('delete-btn').text('delete');

        deleteBtn.click(function(){
            deleteTask(task.id);
        });

        taskItem.append(taskText);
        taskItem.append(deleteBtn);
        $('#taskList').append(taskItem);
    });
}

function addTask() {
    const taskText = $('#taskInput').val().trim();

    if(taskText === '') {
        alert('Please enter a task!');
        return;
    }
    $.ajax({
        url: '/api/tasks',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ text: taskText }),
        success: function(newTask) {
            $('#taskInput').val('');
            loadTasks();
        },
        error: function(error) {
            console.error('Error adding taks:', error);
        }
    });
}

function deleteTask(taskId) {
    $.ajax({
        url: '/api/tasks/' + taskId,
        method: 'DELETE',
        success: function() {
            loadTasks();
        },
        error: function(error){
            console.error('Errors deleting task', error);

        }
    });
}


});