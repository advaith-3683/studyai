const KEY = "tasks";

const delay = () => new Promise((resolve) => setTimeout(resolve, 500));

const readTasks = () => {
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : [];
};

const saveTasks = (tasks) => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};

export const getTasks = async () => {
  await delay();
  return readTasks();
};

export const getTaskById = async (id) => {
  await delay();
  const task = readTasks().find((t) => String(t.id) === String(id));
  if (!task) {
    throw new Error("Task not found");
  }
  return task;
};

export const createTask = async ({ title, subject, priority }) => {
  await delay();
  if (!title || title.trim() === "" || !subject || subject.trim() === "") {
    throw new Error("Title and subject are required");
  }
  const newTask = {
    id: Date.now(),
    title: title.trim(),
    subject: subject.trim(),
    priority,
    status: "pending",
  };
  saveTasks([...readTasks(), newTask]);
  return newTask;
};

export const updateTask = async (id, updates) => {
  await delay();
  const tasks = readTasks();
  const found = tasks.find((t) => String(t.id) === String(id));
  if (!found) {
    throw new Error("Task not found");
  }
  const updated = {
    ...found,
    ...updates,
    title: updates.title.trim(),
    subject: updates.subject.trim(),
  };
  saveTasks(tasks.map((t) => (String(t.id) === String(id) ? updated : t)));
  return updated;
};

export const deleteTask = async (id) => {
  await delay();
  const tasks = readTasks();
  const found = tasks.find((t) => String(t.id) === String(id));
  if (!found) {
    throw new Error("Task not found");
  }
  saveTasks(tasks.filter((t) => String(t.id) !== String(id)));
};
