import { tasks } from "./app.js";
import { Task } from "./task.js";

const renderedTasks = document.querySelectorAll("#task");

const modal = document.getElementById("modal");
const btnClose = document.querySelector("#close-btn");
const modalLabel = document.getElementById("modal-label");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalStatus = document.getElementById("modal-status");

const btnsAddTask = document.querySelectorAll("#btn-add-task");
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
    modal.classList.add("hidden");
    createTaskBtn.classList.add("hidden");
    updateTaskBtns.classList.add("hidden");
  });

  //Close modal on ESC key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      modal.classList.add("hidden");
      addModal.classList.add("hidden");
    }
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
