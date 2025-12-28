const API_BASE_URL =
  import.meta.env.VITE_API_URL || "https://web-production-57f88.up.railway.app";

// -------------------------
// Token management
// -------------------------
export const getToken = (): string | null => localStorage.getItem("jwt_token");
export const saveToken = (token: string): void =>
  localStorage.setItem("jwt_token", token);
export const removeToken = (): void => localStorage.removeItem("jwt_token");

// -------------------------
// LOGIN
// -------------------------
export const loginAPI = async (username: string, password: string) => {
  const formData = new URLSearchParams({ username, password });

  const res = await fetch(`${API_BASE_URL}/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Login failed");
  }

  const data = await res.json();
  saveToken(data.access_token); // Salvează token imediat
  return data;
};

// -------------------------
// ARTICLES API
// -------------------------
export const getArticlesAPI = async (page = 1, limit = 6) => {
  const res = await fetch(
    `${API_BASE_URL}/articles?page=${page}&limit=${limit}`
  );
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export const getArticleAPI = async (id: number) => {
  const res = await fetch(`${API_BASE_URL}/articles/${id}`);
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  return res.json();
};

export const createArticleAPI = async (articleData: Record<string, any>) => {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const formData = new URLSearchParams();
  Object.entries(articleData).forEach(([key, value]) => {
    if (value !== undefined && value !== null)
      formData.append(key, value as string);
  });

  const res = await fetch(`${API_BASE_URL}/create-article/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    if (res.status === 401) removeToken();
    const err = await res.json();
    throw new Error(err.detail || "Failed to create article");
  }

  return res.json();
};

export const updateArticleAPI = async (
  id: number,
  updateData: Record<string, any>
) => {
  const token = getToken();
  if (!token) throw new Error("No authentication token found");

  const formData = new URLSearchParams();
  Object.entries(updateData).forEach(([key, value]) => {
    if (value !== undefined && value !== null)
      formData.append(key, value as string);
  });

  const res = await fetch(`${API_BASE_URL}/update-article/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!res.ok) {
    if (res.status === 401) removeToken();
    const err = await res.json();
    throw new Error(err.detail || "Failed to update article");
  }

  return res.json();
};

export const deleteArticleAPI = async (id: number) => {
  const token = getToken();
  if (!token) throw new Error("No authentication token found");

  const res = await fetch(`${API_BASE_URL}/delete-article/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    if (res.status === 401) removeToken();
    const err = await res.json();
    throw new Error(err.detail || "Failed to delete article");
  }

  return res.json();
};
