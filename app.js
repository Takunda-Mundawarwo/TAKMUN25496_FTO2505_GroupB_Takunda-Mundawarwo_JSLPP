import { retrieveTasks } from "./localStorage.js";
import { renderTask } from "./render.js";
import {
  setupModalOpenHandler,
  setupModalCloseHandler,
  setupModalFormSubmitHandler,
} from "./modalHandlers.js";
import { setupSidebarHandler } from "./sidebar.js";
import { setupThemeToggle } from "./theme.js";

export const tasks = retrieveTasks();

function initialiseKanban() {
  setupModalOpenHandler();
  setupModalCloseHandler();
  setupModalFormSubmitHandler();
  setupSidebarHandler();
  setupThemeToggle();
  tasks.forEach(renderTask);
}

document.addEventListener("DOMContentLoaded", initialiseKanban);
