import { tasks } from "../app.js";
import { Task, addNewTask, updateTask, deleteTask } from "../task/task.js";

const STATUSES = ["todo", "doing", "done"];
const PRIORITIES = ["low", "medium", "high"];
let idOfTaskToUpdate = null;

//Page Elements
const tasksSection = document.getElementById("tasks-section");
const btnsAddTask = document.querySelectorAll("#btn-add-task");

//Modal Elements
const modal = document.getElementById("modal");
const btnClose = document.querySelector("#close-btn");
const modalLabel = document.getElementById("modal-label");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalStatus = document.getElementById("modal-status");
const modalPriority = document.getElementById("modal-priority");
const createTaskBtn = document.getElementById("btn-create-task");
const updateTaskBtns = document.getElementById("btns-update");
const saveChangesBtn = document.getElementById("btn-save-changes");
const deleteTaskBtn = document.getElementById("btn-delete-task");
const confirmDeletionModal = document.getElementById("modal-confirm-deletion");
const confirmDeleteBtn = document.getElementById("btn-confirm-deletion");
const cancelDeletionBtn = document.getElementById("btn-cancel-deletion");

export function setupModalOpenHandler() {
  //Add event listener to open Add New Task modal
  btnsAddTask.forEach((button) => {
    button.addEventListener("click", () => {
      modalLabel.innerText = "Add New Task";
      createTaskBtn.classList.remove("hidden");
      openModal();
    });
  });

  //Add event listener to open Update Task modal
  tasksSection.addEventListener("click", function (event) {
    if (event.target.id === "task") {
      //Find selected task & open modal with task details
      modalLabel.innerText = "Task";
      idOfTaskToUpdate = event.target.dataset.id;
      updateTaskBtns.classList.remove("hidden");
      const selectedTask = tasks.find((task) => task.id == idOfTaskToUpdate);
      openModal(selectedTask);
    }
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

    if (isInputValid()) {
      const title = modalTitle.value.trim();
      const description = modalDescription.value.trim();
      const status = STATUSES[modalStatus.selectedIndex];
      const priority = PRIORITIES[modalPriority.selectedIndex];
      const task = new Task(title, description, status, priority);
      addNewTask(task);
      closeModal();
    }
  });

  saveChangesBtn.addEventListener("click", (e) => {
    e.preventDefault();

    if (isInputValid()) {
      const title = modalTitle.value.trim();
      const description = modalDescription.value.trim();
      const status = STATUSES[modalStatus.selectedIndex];
      const priority = PRIORITIES[modalPriority.selectedIndex];
      const task = new Task(
        title,
        description,
        status,
        priority,
        idOfTaskToUpdate
      );
      updateTask(task);
      closeModal();
    }
  });

  deleteTaskBtn.addEventListener("click", (e) => {
    e.preventDefault();
    confirmDeletionModal.classList.remove("hidden");
  });

  confirmDeleteBtn.addEventListener("click", (e) => {
    e.preventDefault();

    deleteTask(idOfTaskToUpdate);
    closeModal();
  });

  cancelDeletionBtn.addEventListener("click", (e) => {
    e.preventDefault();
    confirmDeletionModal.classList.add("hidden");
  });
}

/**
 * Opens the modal either populated with information for
 * a selected task, or with no task infomation.
 *
 * @param {Task} task - The Task Object (optional)
 */
function openModal(
  task = { title: "", description: "", status: "todo", priority: "low" }
) {
  //populate modal
  modalTitle.value = task.title;
  modalDescription.value = task.description;
  modalStatus.selectedIndex = ["todo", "doing", "done"].indexOf(task.status);
  modalPriority.selectedIndex = ["low", "medium", "high"].indexOf(
    task.priority
  );

  //show modal
  modal.classList.remove("hidden");
}

function closeModal() {
  createTaskBtn.classList.add("hidden");
  updateTaskBtns.classList.add("hidden");
  document.getElementById("input-error").classList.add("hidden");
  confirmDeletionModal.classList.add("hidden");
  modal.classList.add("hidden");
}

/**
 * Checks if input provided to modal is valid,
 *
 * @returns {boolean} - True if modal input is valid, else false
 */
function isInputValid() {
  const title = modalTitle.value.trim();

  if (title) {
    return true;
  }

  document.getElementById("input-error").classList.remove("hidden");
  return false;
}
