const URL = import.meta.env.VITE_API_URL;

async function handleHttpErrors(res) {
  if (res.ok) return res.json();

  const body = await res.json().catch(() => ({}));
  const reasons = {
    400: "Invalid input. Check the fields.",
    401: "Wrong email or password.",
    403: "You do not have access.",
    404: "Not found.",
    409: "This email is already registered.",
    500: "Server error. Try again later.",
  };
  throw new Error(body.msg || reasons[res.status] || `Error ${res.status}`);
}

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${URL}${path}`, options);
  } catch {
    throw new Error("Cannot reach the server. Is the backend running?");
  }
  return handleHttpErrors(res);
}

export async function login(email, password) {
  const data = await request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("token", data.token);
  return data;
}

export async function signup(name, email, password) {
  return request("/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
}

export function logout() {
  localStorage.removeItem("token");
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getUserEmail() {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).email;
  } catch {
    return null;
  }
}

export async function getCategories() {
  return request("/categories");
}

export async function getProductsByCategory(categoryId) {
  return request(`/products?categoryId=${categoryId}`);
}