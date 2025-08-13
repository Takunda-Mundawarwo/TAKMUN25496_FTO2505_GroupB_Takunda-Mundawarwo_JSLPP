import { Task } from "./task.js";

const toDoList = document.getElementById("todo-list");
const doingList = document.getElementById("doing-list");
const doneList = document.getElementById("done-list");

/**
 * Renders a task in its appropriate column on the document.
 *
 * @param {Task} task - The task Object
 */
export function renderTask(task) {
  const renderedTask = document.createElement("div");
  renderedTask.setAttribute("id", "task");

  renderedTask.innerText = task.title;
  renderedTask.setAttribute("data-id", task.id);
  renderedTask.setAttribute("data-status", task.status);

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
 * Updates the rendering of an existing task in the DOM
 *
 * @param {Task} updatedTask The updated task object.
 */
export function updateRenderedTask(updatedTask) {
  //Get NodeList of tasks elements and convert it into an array
  const renderedTasksNodeList = document.querySelectorAll("#task");
  const renderedTasksArray = [];
  renderedTasksNodeList.forEach((task) => renderedTasksArray.push(task));

  const taskToUpdate = renderedTasksArray.find(
    (task) => task.dataset.id == updatedTask.id
  );

  if (taskToUpdate.dataset.status == updatedTask.status) {
    taskToUpdate.innerHTML = updatedTask.title;
  } else {
    taskToUpdate.remove();
    renderTask(updatedTask);
  }
}

/**
 * Removes a task from the DOM
 *
 * @param {number} deletedTaskId The Id of the task to be deleted.
 */
export function deleteRenderedTask(deletedTaskId) {
  //Get NodeList of tasks elements and convert it into an array
  const renderedTasksNodeList = document.querySelectorAll("#task");
  const renderedTasksArray = [];
  renderedTasksNodeList.forEach((task) => renderedTasksArray.push(task));

  const taskToDelete = renderedTasksArray.find(
    (task) => task.dataset.id == deletedTaskId
  );
  taskToDelete.remove();
}
