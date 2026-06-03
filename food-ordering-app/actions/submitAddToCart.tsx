'use server'
import pool from "../lib/db"

const submitAddToCart =async (foodId: number) => {
  await pool.query(`INSERT INTO cart_items(menu_item_id) VALUES ($1)`, [foodId])
}

export default submitAddToCart