const delay = () => new Promise((resolve) => setTimeout(resolve, 500));

const readUsers = () => {
  const saved = localStorage.getItem("users");
  return saved ? JSON.parse(saved) : [];
};

export const getCurrentUser = () => {
  const saved = localStorage.getItem("user");
  return saved ? JSON.parse(saved) : null;
};

export const register = async ({ name, email, password }) => {
  await delay();
  const users = readUsers();
  if (users.find((u) => u.email === email)) {
    throw new Error("This email is already registered.");
  }
  localStorage.setItem("users", JSON.stringify([...users, { name, email, password }]));
  const user = { name, email };
  localStorage.setItem("user", JSON.stringify(user));
  return user;
};

export const login = async ({ email, password }) => {
  await delay();
  const found = readUsers().find((u) => u.email === email && u.password === password);
  if (!found) {
    throw new Error("Invalid email or password.");
  }
  const user = { name: found.name, email: found.email };
  localStorage.setItem("user", JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem("user");
};
