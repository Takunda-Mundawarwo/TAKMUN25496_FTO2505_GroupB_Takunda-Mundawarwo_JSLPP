export { retrieveTasks };
import { tasks } from "./app.js";

/**
 * Retrieves and returns tasks from local storage
 *
 * @returns {Array} - The array of existing tasks
 */
function retrieveTasks() {
  const tasksJSON = localStorage.getItem("kanban-tasks");
  if (!tasksJSON) {
    return [];
  }

  return JSON.parse(tasksJSON);
}

/**
 * Saves an array of tasks to local storage
 *
 * @param {Array} tasks - The array tasks to be saved to local storage
 */
function saveTasks(tasks) {
  localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
}
