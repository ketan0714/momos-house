import pool from "../config/db.js";

export const getAllOutlets = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM outlets ORDER BY id ASC"
    );

    res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows,
    });
  } catch (error) {
    console.error("Error fetching outlets:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch outlets",
    });
  }
};
