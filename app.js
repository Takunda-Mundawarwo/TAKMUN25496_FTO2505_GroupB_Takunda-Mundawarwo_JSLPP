import { retrieveTasks } from "./localStorage.js";
import {
  setupModalOpenHandler,
  setupModalCloseHandler,
  setupModalFormSubmitHandler,
} from "./modalHandlers.js";

export const tasks = retrieveTasks();

//render all tasks on app load
tasks.forEach(renderTask);

setupModalOpenHandler();
