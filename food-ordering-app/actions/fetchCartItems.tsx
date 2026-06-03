'use server'

import pool from "../lib/db"

type CartItem = {
  id: number
  name: string
}

const fetchCartItems = async (): Promise<CartItem[]> => {
  try {
    const { rows } = await pool.query(
      `
      SELECT
        ci.id AS id,
        mi.name
      FROM cart_items ci
      JOIN menu_items mi ON mi.id = ci.menu_item_id
      ORDER BY ci.created_at DESC, mi.name ASC
      `
    )

    return rows
  } catch (err: any) {
    console.log(err)
    return []
  }
}

export default fetchCartItems
