'use server'

import pool from "../lib/db"

const fetchFoods =async () => {
 
try{
    const { rows } = await pool.query(
      `SELECT * FROM menu_items`
    )
    return rows;
}catch(err:any){
    console.log(err)
}
}

export default fetchFoods