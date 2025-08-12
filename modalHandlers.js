import { tasks } from "./app.js";
import { Task, addNewTask, updateTask, deleteTask } from "./task.js";

const STATUSES = ["todo", "doing", "done"];
let updatingTaskId = null;

//Page Elements
const renderedTasks = document.querySelectorAll("#task");
const btnsAddTask = document.querySelectorAll("#btn-add-task");

//Modal Elements
const modal = document.getElementById("modal");
const btnClose = document.querySelector("#close-btn");
const modalLabel = document.getElementById("modal-label");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalStatus = document.getElementById("modal-status");
const createTaskBtn = document.getElementById("btn-create-task");
const updateTaskBtns = document.getElementById("bts-update");
const saveChangesBtn = document.getElementById("btn-save-changes");
const deleteTaskBtn = document.getElementById("btn-delete-task");

export function setupModalOpenHandler() {
  //open Add New Task modal
  btnsAddTask.forEach((button) => {
    button.addEventListener("click", () => {
      modalLabel.innerText = "Add New Task";
      createTaskBtn.classList.remove("hidden");
      openModal();
    });
  });

  //open Update Task modal
  renderedTasks.forEach((renderedTask) => {
    renderedTask.addEventListener("click", (renderedTask) => {
      updatingTaskId = renderedTask.dataset.id;
      modalLabel.innerText = "Task";
      updateTaskBtns.classList.remove("hidden");
      const selectedTask = tasks.find(
        (task) => task.id == renderedTask.dataset.id
      );
      openModal(selectedTask);
    });
  });
}

export function setupModalCloseHandler() {
  //close modal with close button
  btnClose.addEventListener("click", () => {
    closeModal();
  });

  //Close modal on ESC key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeModal();
    }
  });
}

export function setupModalFormSubmitHandler() {
  createTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (modalTitle.checkValidity) {
      const title = modalTitle.value;
      const description = modalDescription.value;
      const status = STATUSES[modalStatus.selectedIndex];
      const task = new Task(title, description, status);
      addNewTask(task);
      closeModal();
    } else {
      modalTitle.reportValidity();
    }
  });

  saveChangesBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (modalTitle.checkValidity) {
      const title = modalTitle.value;
      const description = modalDescription.value;
      const status = STATUSES[modalStatus.selectedIndex];
      const task = new Task(title, description, status, updatingTaskId);
      updateTask(task);
      closeModal();
    } else {
      modalTitle.reportValidity();
    }
  });

  deleteTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();

    deleteTask(updatingTaskId);
    closeModal();
  });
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

function closeModal() {
  modal.classList.add("hidden");
  createTaskBtn.classList.add("hidden");
  updateTaskBtns.classList.add("hidden");
}
