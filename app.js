import { retrieveTasks, saveTasks } from "./localStorage.js";

const toDoList = document.getElementById("todo-list");
const doingList = document.getElementById("doing-list");
const doneList = document.getElementById("done-list");
const tasksSection = document.getElementById("tasks-section");

const modal = document.getElementById("modal");
const btnsClose = document.querySelectorAll("#close-btn");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalStatus = document.getElementById("modal-status");

const btnsAddTask = document.querySelectorAll("#btn-add-task");
const btnCreateTask = document.getElementById("btn-create-task");
const addModal = document.getElementById("modal-add");
const addModalTitle = document.getElementById("modal-add-title");
const addModalDescription = document.getElementById("modal-add-description");
const addModalStatus = document.getElementById("modal-add-status");

const statuses = ["todo", "doing", "done"];
export const tasks = retrieveTasks();

//render all tasks on app load
tasks.forEach(renderTask);

//open new task creation modal
btnsAddTask.forEach((button) => {
  button.addEventListener("click", () => {
    addModal.classList.remove("hidden");
  });
});

//Create task & save it to local storage
btnCreateTask.addEventListener("click", () => {
  const task = createTask();
  addTask(task);
  renderTask(task);

  addModal.classList.add("hidden");
});

// Event delegation to open task update modal
tasksSection.addEventListener("click", function (event) {
  if (event.target.id === "task") {
    //Find selected task & open modal with task details
    const selectedTask = tasks.find(
      (task) => task.id == event.target.dataset.id
    );
    openModal(selectedTask);
  }
});

// Close modal
btnsClose.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.add("hidden");
    addModal.classList.add("hidden");
  });
});

//Close modal on ESC key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    modal.classList.add("hidden");
    addModal.classList.add("hidden");
  }
});

/**
 * @typedef {Object} Task
 * @property {number} id - The tasks ID.
 * @property {string} title - The task's title.
 * @property {string} description - The task's description.
 * @property {string} status - The tasks's status - "todo", "doing, or "done".
 */
/**
 * Renders a task in its appropriate column on the document.
 * @param {Task} task - The task Object
 */
function renderTask(task) {
  const renderedTask = document.createElement("div");
  renderedTask.setAttribute("id", "task");

  renderedTask.innerText = task.title;
  renderedTask.setAttribute("data-id", task.id);

  switch (task.status) {
    case "todo":
      toDoList.appendChild(renderedTask);
      break;

    case "doing":
      doingList.appendChild(renderedTask);
      break;

    case "done":
      doneList.appendChild(renderedTask);
      break;
  }
}

/**
 * Opens the modal either populated with information for
 * a selected task, or with no task infomation.
 *
 * @param {Task} task - The Task Object (optional)
 */
function openModal(task = { title: "", description: "", status: "todo" }) {
  //populate modal
  modalTitle.value = task.title;
  modalDescription.value = task.description;
  modalStatus.selectedIndex = ["todo", "doing", "done"].indexOf(task.status);

  //show modal
  modal.classList.remove("hidden");
}

/**
 * Creates a task object from information entered to the modal
 *
 * @returns {Task} A task object
 */
function createTask() {
  const id = tasks.length + 1;
  const title = addModalTitle.value;
  const description = addModalDescription.value;
  const status = statuses[addModalStatus.selectedIndex];

  return {
    id: id,
    title: title,
    description: description,
    status: status,
  };
}
