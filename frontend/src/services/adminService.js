
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/menu`;

// Handle expired or invalid JWT
const handleAuthFailure = (response) => {
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";

    throw new Error("Your session has expired. Please login again.");
  }
};

// Fetch all menu items
export const getAdminMenu = async () => {
  const response = await fetch(API_URL);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch menu");
  }

  return result.data;
};

// Fetch menu summary
export const getMenuSummary = async () => {
  const response = await fetch(`${API_URL}/summary`);
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch menu summary");
  }

  return result.data;
};

// Add menu item
export const createMenuItem = async (item) => {
  const response = await fetch(API_URL, {

    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(item),
  });

  handleAuthFailure(response);

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create menu item");
  }

  return result.data;
};

// Update menu item
export const updateMenuItem = async (id, item) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(item),
  });

  handleAuthFailure(response);

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update menu item");
  }

  return result.data;
};

// Delete menu item
export const deleteMenuItem = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  }); 

  handleAuthFailure(response);

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete menu item");
  }

  return result.data;
};
