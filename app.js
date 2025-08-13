import { retrieveTasks } from "./localStorage.js";
import { renderTask } from "./render.js";
import {
  setupModalOpenHandler,
  setupModalCloseHandler,
  setupModalFormSubmitHandler,
} from "./modalHandlers.js";

export const tasks = retrieveTasks();

function initialiseKanban() {
  setupModalOpenHandler();
  setupModalCloseHandler();
  setupModalFormSubmitHandler();
  tasks.forEach(renderTask);
}

document.addEventListener("DOMContentLoaded", initialiseKanban);
