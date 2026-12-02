const BASE_URL = "https://jsonplaceholder.typicode.com/posts";

async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// READ
export const getAllPosts = () => request(BASE_URL);
export const getPostById = (id) => request(`${BASE_URL}/${id}`);

// CREATE
export const createPost = (data) =>
  request(BASE_URL, { method: "POST", body: JSON.stringify(data) });

// UPDATE
export const updatePost = (id, data) =>
  request(`${BASE_URL}/${id}`, { method: "PUT", body: JSON.stringify(data) });

// DELETE
export const deletePost = (id) =>
  request(`${BASE_URL}/${id}`, { method: "DELETE" });