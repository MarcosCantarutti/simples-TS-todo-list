import { v4 as uuidv4 } from 'uuid';

/*
    String → Text
    Number → Numbers
    Boolean → True or False ( Yes or No )
    Array → List (A Group of Things)
    Object → Dictionary (Information About One Thing)
*/

type Task = {
    id: string,
    title: string,
    completed: boolean,
    createdAt: Date
}


const list = document.querySelector<HTMLUListElement>('#list')
const input = document.querySelector<HTMLInputElement>('#input-task')
const form = document.querySelector<HTMLFormElement>('form')
const button = document.getElementById('btn-task') as HTMLButtonElement | null

form?.addEventListener('submit', addTask)
button?.addEventListener('click', addTask)


let tasks: Task[] = loadTasks();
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
    const span = document.createElement("span");
    const button = document.createElement("button")

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked
        saveTasks();
        // Update visual state
        if (task.completed) {
            span.style.textDecoration = "line-through";
            span.style.opacity = "0.6";
            span.style.color = "var(--text-muted)";
        } else {
            span.style.textDecoration = "none";
            span.style.opacity = "1";
            span.style.color = "var(--text-primary)";
        }
    })
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    span.textContent = task.title;
    if (task.completed) {
        span.style.textDecoration = "line-through";
        span.style.opacity = "0.6";
        span.style.color = "var(--text-muted)";
    }

    button.innerHTML = "×"
    button.setAttribute("aria-label", "Delete task");
    button.addEventListener('click', () => {
        // Smooth removal animation
        li.style.animation = "slideOut 0.3s ease-out";
        setTimeout(() => {
            removeTask(task.id);
            saveTasks();
            li.remove();
        }, 250);
    })

    label.append(checkbox, span);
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



