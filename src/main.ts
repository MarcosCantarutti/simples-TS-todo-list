import { v4 as uuidv4 } from 'uuid';

type Task = {
    id: string,
    title: string,
    completed: boolean,
    createdAt: Date
}


const list = document.querySelector<HTMLUListElement>('#list')
const input = document.querySelector<HTMLInputElement>('#input-task')
const button = document.getElementById('btn-task') as HTMLButtonElement | null
button?.addEventListener('click', addTask)


let tasks: Task[] = loadTasks();

// tasks.forEach(task => {
//     addListItem(task)
// })

tasks.forEach(addListItem) // function reference / callback shorthand



function addTask(event: Event) {
    event.preventDefault()
    if (input instanceof HTMLInputElement) {

        if (!input.value.trim()) return;

        let task: Task = {
            id: uuidv4(),
            title: input.value,
            completed: false,
            createdAt: new Date()
        }

        tasks.push(task)
        saveTasks();

        addListItem(task);
        input.value = '';
    }
}


function addListItem(task: Task) {
    const li = document.createElement("li");
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    const button = document.createElement("button")

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked
        saveTasks();
    })
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    button.innerHTML = "X"
    button.addEventListener('click', () => {
        removeTask(task.id);
        saveTasks();
        window.location.reload();
    })


    label.append(checkbox, task.title);
    li.append(label);
    li.append(button);
    list?.append(li);
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks))
}

function loadTasks(): Task[] {
    const tasks = localStorage.getItem('tasks');
    if (tasks == null) return []
    return JSON.parse(tasks);
}


function removeTask(id: string) {

    if (tasks.length > 0) {
        tasks = tasks.filter((task) => {
            return task.id !== id
        })
    }
}



