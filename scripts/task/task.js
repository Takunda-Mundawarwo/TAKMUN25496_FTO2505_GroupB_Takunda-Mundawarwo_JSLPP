import { tasks } from "../app.js";
import { saveTasks } from "../utilities/localStorage.js";
import {
  renderTask,
  updateRenderedTask,
  deleteRenderedTask,
} from "../UI/render.js";

export class Task {
  /**
   * Creates a new Task object
   *
   * @param {string} title The task title
   * @param {string} description The task description
   * @param {string} status The task status
   * @param {string} priority The task priority level
   * @param {number} id (optional) The tasks id
   */
  constructor(
    title,
    description,
    status,
    priority,
    id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
    this.priority = priority;
  }
}

/**
 * Adds new task to task array saves updated array
 *
 * @param {Task} task - The task object
 */
export function addNewTask(task) {
  tasks.push(task);
  saveTasks(tasks);
  renderTask(task);
}

/**
 * Updates Existing task in tasks array
 *
 * @param {Task} updatedTask - The updated Task object
 */
export function updateTask(updatedTask) {
  const updatedIndex = tasks.findIndex((task) => task.id == updatedTask.id);
  tasks.splice(updatedIndex, 1, updatedTask);
  saveTasks(tasks);
  updateRenderedTask(updatedTask);
}

/**
 * Deletes a Task from the tasks array
 *
 * @param {Number} deletedTaskId - The id of the task being deleted
 */
export function deleteTask(deletedTaskId) {
  const deletedIndex = tasks.findIndex((task) => task.id == deletedTaskId);
  tasks.splice(deletedIndex, 1);
  saveTasks(tasks);
  deleteRenderedTask(deletedTaskId);
}
