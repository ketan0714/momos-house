
import { menuImages } from "../data.js";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/menu`;

// Fetch menu items from Express backend
export const getMenuItems = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch menu items");
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error("Menu API returned an unsuccessful response");
  }

  // Convert backend data into the format FoodCard expects
  return result.data.map((item) => {
    let category = item.category;

    if (item.category === "Steamed Momos") {
      category = "Steamed";
    } else if (item.category === "Fried Momos") {
      category = "Fried";
    } else if (item.category === "Gravy Momos") {
      category = "Specials";
    } else if (item.category === "Special Momos") {
      category = item.name.toLowerCase().includes("tandoori")
        ? "Tandoori"
        : "Specials";
    }

    const type = item.name.toLowerCase().includes("veg") ||
      item.name.toLowerCase().includes("paneer")
        ? "Veg"
        : "Non-veg";

    return {
      id: item.id,
      name: item.name,
      category,
      type,
      tag: "Our Menu",
      price: Number(item.price),
      img: menuImages[item.image_url],
      desc: item.description,
    };
  });
};
