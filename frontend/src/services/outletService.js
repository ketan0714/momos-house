
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/outlets`;

// Fetch outlet details from Express backend
export const getOutlets = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch outlets");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error("Outlet API returned an unsuccessful response");
  }

  return result.data;
};
