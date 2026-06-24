class Utility{
    #generateId(){
        return crypto.randomUUID()
     } 

    get id(){
        return this.#generateId()
    } 
}

const gameRules = new Utility()



class Task{
    status = "pending";
    creationDate = new Date();
    id = gameRules.id;

    constructor(text){
        this.text = text
        
        
    }
}
const taskList = [];





const taskInputElement = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');

addBtn.addEventListener('click', ()=>{

    let taskInput = taskInputElement.value;
    const task = new Task(taskInput)

    taskInputElement.value = '';
    taskList.push(task)
    console.log(`id: ${task.id} \nstatus: ${task.status} \ncreationDate: ${task.creationDate.getMonth()+1}-${task.creationDate.getDate()}-${task.creationDate.getFullYear()}\ntext: ${task.text}`)

    const taskListElement = document.getElementById('taskList');
    const taskItemElement = document.createElement('li');
    const taskCheckbox = document.createElement('input');
    const taskItem = document.createElement('label');
    const deleteTaskBtn = document.createElement('button');
    deleteTaskBtn.textContent = 'x';
    deleteTaskBtn.id = 'deleteBtn';
    deleteTaskBtn.classList.add('delete-btn');
    taskCheckbox.setAttribute('type','checkbox');
    taskCheckbox.setAttribute('id',task.id);
    taskCheckbox.setAttribute('name',task.id);
    taskItem.setAttribute('for',task.id);
    taskItem.textContent = task.text;
    taskItemElement.append(taskCheckbox,taskItem);

    taskListElement.appendChild(taskItemElement);
    taskItem.after(deleteTaskBtn);

    taskItem.addEventListener('click',()=>{
        task.status = 'complete';
        console.log(`id: ${task.id} \nstatus: ${task.status} \ncreationDate: ${task.creationDate.getMonth()+1}-${task.creationDate.getDate()}-${task.creationDate.getFullYear()}\ntext: ${task.text}`)
    })

    deleteTaskBtn.addEventListener('click',()=>{
        taskItemElement.remove();
        taskList.pop()
        console.log(taskList)
    })


})

const taskItem = document.createElement('li');



// completeBtn.addEventListener('click',()=>{
    
// })

