export function saveTasks(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.log(error);
  }
}

export function loadTasks(key) {
  try {
    const task = window.localStorage.getItem(key);
    return task ? JSON.parse(task) : undefined;
  } catch (error) {
    console.log(error);
  }
}
