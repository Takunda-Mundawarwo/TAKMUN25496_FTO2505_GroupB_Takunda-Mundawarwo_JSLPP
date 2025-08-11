import { tasks } from "./app.js";

export default class Task {
  constructor(title, description, status) {
    this.id = tasks[tasks.length - 1] + 1;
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
    const index = tasks.findIndex((task) => task.id == updatesTask.id);
    tasks.splice(index, 1, updatedTask);
  }

  deleteTask(deletedTaskId) {
    const deletedIndex = tasks.findIndex((task) => task.id == deletedTaskId);
    tasks.splice(deletedIndex, 1);
  }
}
