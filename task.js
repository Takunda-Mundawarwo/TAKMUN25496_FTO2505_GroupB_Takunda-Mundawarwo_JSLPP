import { tasks } from "./app.js";

export default class Task {
  /**
   * Creates a new Task object
   *
   * @param {string} title The task title
   * @param {string} description The task description
   * @param {string} status The task status
   * @param {number} id (optional) The tasks id
   */
  constructor(
    title,
    description,
    status,
    id = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1
  ) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.status = status;
  }

  /**
   * Adds new task to task array saves updated array
   *
   * @param {Task} task - The task object
   */
  addTask(task) {
    tasks.push(task);
  }

  /**
   * Updates Existing task in tasks array
   *
   * @param {Task} updatedTask - The updated Task object
   */
  updateTask(updatedTask) {
    const updatedIndex = tasks.findIndex((task) => task.id == updatedTask.id);
    tasks.splice(updatedIndex, 1, updatedTask);
  }

  /**
   * Deletes a Task from the tasks array
   *
   * @param {Number} deletedTaskId - The id of the task being deleted
   */
  deleteTask(deletedTaskId) {
    const deletedIndex = tasks.findIndex((task) => task.id == deletedTaskId);
    tasks.splice(deletedIndex, 1);
  }
}
