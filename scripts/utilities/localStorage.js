import { tasks } from "../app.js";

const API_URl = "https://jsl-kanban-api.vercel.app/";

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
      stopLoadingScreen();
      return retrievedTasks;
    } catch (error) {
      stopLoadingScreen();
      Alert("Error parsing tasks from localStorage:", error);
      return [];
    }
  } else {
    fetch("API_URL")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not fetch data from API");
        } else {
          stopLoadingScreen();
          return response.json();
        }
      })
      .catch((error) => {
        stopLoadingScreen();
        Alert("Error loading tasks from API:", error);
        return [];
      });
  }
}

/**
 * Saves an array of tasks to local storage
 *
 * @param {Array} tasks - The array tasks to be saved to local storage
 */
export function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function stopLoadingScreen() {
  document.getElementById("loading-screen").classList.add("hidden");
}
