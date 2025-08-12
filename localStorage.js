import { tasks } from "./app.js";

const API_URl = "";

/**
 * Initialises tasks array with data from localStorage, or API if
 * localStorage data is not available.
 *
 * @returns {Array} - The array of existing tasks
 */
export function retrieveTasks() {
  const tasksJSON = localStorage.getItem("tasks");
  if (tasksJSON) {
    try {
      const retrievedTasks = JSON.parse(tasksJSON);
      console.log("tasks were parsed");
      return retrievedTasks;
    } catch (error) {
      console.error("Error parsing tasks from localStorage", error);
    }
  } else {
    return [];
  }

  // fetch(API_URL)
  //   .then((response) => {
  //     if (!response.ok) {
  //       throw new Error("Could not fetch data from API");
  //     }
  //     return response.json();
  //   })
  //   .catch((error) => console.error("Error loading tasks from API:", error))
}

/**
 * Saves an array of tasks to local storage
 *
 * @param {Array} tasks - The array tasks to be saved to local storage
 */
export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
