import { retrieveTasks } from "./utilities/localStorage.js";
import { renderTask } from "./UI/render.js";
import {
  setupModalOpenHandler,
  setupModalCloseHandler,
  setupModalFormSubmitHandler,
} from "./UI/modalHandlers.js";
import { setupSidebarHandler } from "./UI/sidebar.js";
import { setupThemeToggle } from "./UI/theme.js";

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
