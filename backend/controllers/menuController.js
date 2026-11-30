
import pool from "../config/db.js";

// Get all menu items
export const getAllMenuItems = async (req, res) => {
  try {
    const { category } = req.query;

let query = `
  SELECT
    m.id,
    m.name,
    m.description,
    m.price,
    m.image_url,
    m.is_available,
    c.name AS category
  FROM menu_items m
  JOIN categories c
    ON m.category_id = c.id
`;

const values = [];

if (category) {
  query += ` WHERE c.name = $1`;
  values.push(category);
}

query += ` ORDER BY m.id ASC`;


const result = await pool.query(query, values);
    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });

  } catch (error) {
    console.error("Error fetching menu items:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menu items"
    });
  }
};

// Get a single menu item by ID
export const getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      SELECT
        m.id,
        m.name,
        m.description,
        m.price,
        m.image_url,
        m.is_available,
        c.name AS category
      FROM menu_items m
      JOIN categories c
        ON m.category_id = c.id
      WHERE m.id = $1
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found"
      });
    }

    res.status(200).json({
      success: true,
      data: result.rows[0]
    });

  } catch (error) {
    console.error("Error fetching menu item:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menu item"
    });
  }
};


// Create a new menu item
export const createMenuItem = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      image_url,
      is_available
    } = req.body;

    // Basic input validation
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price, and category are required"
      });
    }

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid number greater than 0"
      });
    }

    // Find category ID
    const categoryResult = await pool.query(
      "SELECT id FROM categories WHERE name = $1",
      [category]
    );

    if (categoryResult.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid category"
      });
    }

    const categoryId = categoryResult.rows[0].id;

    // Insert menu item
    const result = await pool.query(
      `
      INSERT INTO menu_items
        (category_id, name, description, price, image_url, is_available)
      VALUES
        ($1, $2, $3, $4, $5, $6)
      RETURNING id, name, description, price, image_url, is_available
      `,
      [
        categoryId,
        name.trim(),
        description || "",
        Number(price),
        image_url || null,
        is_available ?? true
      ]
    );

    res.status(201).json({
      success: true,
      message: "Menu item created successfully",
      data: {
        ...result.rows[0],
        category
      }
    });

  } catch (error) {
    console.error("Error creating menu item:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create menu item"
    });
  }
};



// Delete a menu item
export const deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `
      DELETE FROM menu_items
      WHERE id = $1
      RETURNING id, name
      `,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu item deleted successfully",
      data: result.rows[0]
    });

  } catch (error) {
    console.error("Error deleting menu item:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete menu item"
    });
  }
};


// Update a menu item
export const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      price,
      category,
      image_url,
      is_available
    } = req.body;

    // Basic validation
    if (!name || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Name, price, and category are required"
      });
    }

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid number greater than 0"
      });
    }

    // Find category ID
    const categoryResult = await pool.query(
      "SELECT id FROM categories WHERE name = $1",
      [category]
    );

    if (categoryResult.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid category"
      });
    }

    const categoryId = categoryResult.rows[0].id;

    // Update menu item
    const result = await pool.query(
      `
      UPDATE menu_items
      SET
        name = $1,
        description = $2,
        price = $3,
        category_id = $4,
        image_url = $5,
        is_available = $6
      WHERE id = $7
      RETURNING id, name, description, price, image_url, is_available
      `,
      [
        name.trim(),
        description || "",
        Number(price),
        categoryId,
        image_url || null,
        is_available ?? true,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Menu item not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Menu item updated successfully",
      data: {
        ...result.rows[0],
        category
      }
    });

  } catch (error) {
    console.error("Error updating menu item:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update menu item"
    });
  }
};


// Get menu summary statistics
export const getMenuSummary = async (req, res) => {
  try {
    // Overall menu statistics
    const summaryResult = await pool.query(`
      SELECT
        COUNT(*) AS total_items,
        COUNT(*) FILTER (WHERE is_available = TRUE) AS available_items,
        COUNT(*) FILTER (WHERE is_available = FALSE) AS unavailable_items,
        ROUND(AVG(price), 2) AS average_price
      FROM menu_items
    `);

    // Category-wise item count
    const categoryResult = await pool.query(`
      SELECT
        c.name AS category,
        COUNT(m.id) AS item_count
      FROM categories c
      LEFT JOIN menu_items m
        ON c.id = m.category_id
      GROUP BY c.id, c.name
      ORDER BY c.id
    `);

    res.status(200).json({
      success: true,
      data: {
        ...summaryResult.rows[0],
        categories: categoryResult.rows
      }
    });

  } catch (error) {
    console.error("Error fetching menu summary:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch menu summary"
    });
  }
};