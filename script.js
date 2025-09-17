//Add a click event listener to the button "add-task"
document.getElementById('add-task').addEventListener('click', function()
{
    //Get the input field with id 'task-input'
    const input= document.getElementById('task-input');

    //create the variable for input and remove extra space
    const task= input.value.trim();

    //Error handling
    if(task)
    {
        //create a new list element
        const li=document.createElement('li');

        //set the li element to task function
        li.textContent= task;

        //Add the li element to the ul with task-list
        document.getElementById('task-list').appendChild(li);

        //Clear the input field for next task
        input.value='';
    }
});