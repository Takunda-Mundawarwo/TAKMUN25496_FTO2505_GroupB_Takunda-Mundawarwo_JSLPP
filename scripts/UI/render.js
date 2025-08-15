import { Task } from "../task/task.js";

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
  renderedTask.classList.add(`${task.priority}`);

  switch (task.status) {
    case "todo":
      if (task.priority == "high") {
        toDoList.prepend(renderedTask);
      } else if (task.priority == "medium") {
        //Find first low priority task and insert current task before it
        const toDoTasksArray = Array.from(toDoList.querySelectorAll("#task"));
        let firstLowPriorityToDo = toDoTasksArray.find((task) =>
          task.classList.contains("low")
        );

        if (firstLowPriorityToDo) {
          toDoList.insertBefore(renderedTask, firstLowPriorityToDo);
        } else {
          toDoList.appendChild(renderedTask);
        }
      } else {
        toDoList.appendChild(renderedTask);
      }
      break;

    case "doing":
      if (task.priority == "high") {
        doingList.prepend(renderedTask);
      } else if (task.priority == "medium") {
        //Find first low priority task and insert current task before it
        const doingTasksArray = Array.from(doingList.querySelectorAll("#task"));
        let firstLowPriorityDoing = doingTasksArray.find((task) =>
          task.classList.contains("low")
        );

        if (firstLowPriorityDoing) {
          doingList.insertBefore(renderedTask, firstLowPriorityDoing);
        } else {
          doingList.appendChild(renderedTask);
        }
      } else {
        doingList.appendChild(renderedTask);
      }
      break;

    case "done":
      if (task.priority == "high") {
        doneList.prepend(renderedTask);
      } else if (task.priority == "medium") {
        //Find first low priority task and insert current task before it
        const doneTasksArray = Array.from(doneList.querySelectorAll("#task"));
        let firstLowPriorityDone = doneTasksArray.find((task) =>
          task.classList.contains("low")
        );

        if (firstLowPriorityDone) {
          doneList.insertBefore(renderedTask, firstLowPriorityDone);
        } else {
          doneList.appendChild(renderedTask);
        }
      } else {
        doneList.appendChild(renderedTask);
      }
      break;
  }
  renderTaskCounts();
}

/**
 * Updates the rendering of an existing task in the DOM
 *
 * @param {Task} updatedTask The updated task object.
 */
export function updateRenderedTask(updatedTask) {
  //Get NodeList of tasks elements and convert it into an array
  const renderedTasksArray = Array.from(document.querySelectorAll("#task"));

  const taskToUpdate = renderedTasksArray.find(
    (task) => task.dataset.id == updatedTask.id
  );

  if (
    taskToUpdate.dataset.status == updatedTask.status &&
    taskToUpdate.classList.contains(updatedTask.priority)
  ) {
    taskToUpdate.innerHTML = updatedTask.title;
    renderTaskCounts();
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
  const renderedTasksArray = Array.from(document.querySelectorAll("#task"));

  const taskToDelete = renderedTasksArray.find(
    (task) => task.dataset.id == deletedTaskId
  );
  taskToDelete.remove();
  renderTaskCounts();
}

/**
 * Renders the task count for each column
 */
function renderTaskCounts() {
  const toDoTasks = toDoList.querySelectorAll("#task");
  const doingTasks = doingList.querySelectorAll("#task");
  const doneTasks = doneList.querySelectorAll("#task");

  const toDoCount = document.getElementById("todo-count");
  const doingCount = document.getElementById("doing-count");
  const doneCount = document.getElementById("done-count");

  toDoCount.innerText = toDoTasks.length ? toDoTasks.length : 0;
  doingCount.innerText = doingTasks.length ? doingTasks.length : 0;
  doneCount.innerText = doneTasks.length ? doneTasks.length : 0;
}
