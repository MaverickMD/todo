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
    isComplete = false;
    creationDate = new Date();
    id = gameRules.id;

    constructor(text){
        this.text = text
    }

    get task(){
        const task = {
            id: this.id,
            isComplete: this.isComplete,
            creationDate: this.creationDate,
            text: this.text
        }
        return task
    }
    toggleStatus(){
        return !this.isComplete
    }
}

const UI = {

        taskInputElement: document.querySelector('#taskInput'),
        taskListElement: document.querySelector('#taskList'), // changing for future expansion
        addBtn: document.querySelector('#addBtn'),

    processInput(){
        const userInput = this.taskInputElement.value.trim()
        this.taskInputElement.value = '';
        return userInput
    },

    renderTaskItem(task){
        if (this.taskListElement.style.display = 'none'){
            this.taskListElement.style.display = 'block';
            console.log('display property read')
        }
        const taskCheckbox = document.createElement('input');
        taskCheckbox.setAttribute('type','checkbox');
        taskCheckbox.setAttribute('id',task.id);
        taskCheckbox.setAttribute('name',task.id);

        const taskItem = document.createElement('label');
        taskItem.setAttribute('for',task.id);
        taskItem.textContent = task.text;

        const deleteTaskBtn = document.createElement('button');
        deleteTaskBtn.textContent = 'x';
        deleteTaskBtn.id = 'deleteBtn';
        deleteTaskBtn.classList.add('delete-btn');
        
        const taskItemElement = document.createElement('li');
        taskItemElement.append(taskCheckbox,taskItem);

        this.taskListElement.appendChild(taskItemElement);
        taskItem.after(deleteTaskBtn);
    }
}

// const taskInputElement = document.getElementById('taskInput');
// const addBtn = document.getElementById('addBtn');

const taskList = []



addBtn.addEventListener('click', ()=>{

    let task = new Task(UI.processInput())
    taskList.push(task)
    const tasksByIds = new Map(
    taskList.map((task)=> [task.id,task])
)

    console.log(taskList,tasksByIds)
    UI.renderTaskItem(task)
//     console.log(task, taskList)

//     taskItem.addEventListener('click',()=>{
//         task.status = 'complete';
//         console.log(task)
//     })

//     deleteTaskBtn.addEventListener('click',()=>{
//         taskItemElement.remove();
//         taskList.pop()
//         console.log(taskList)
//     })
//     tasksByIds.set(task.id,task)
// console.log(tasksByIds)

})

// const taskItem = document.createElement('li');



// completeBtn.addEventListener('click',()=>{
    
// })

