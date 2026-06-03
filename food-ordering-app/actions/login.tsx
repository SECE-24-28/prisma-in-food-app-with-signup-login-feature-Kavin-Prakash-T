'use server'

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import pool from "../lib/db"

export default async function login( formData:FormData){
    const email=formData.get("email")
    const password=formData.get("password")

    console.log("Logging in user")

    const result = await pool.query("SELECT id, username, email FROM users WHERE email = $1 AND password = $2 LIMIT 1", [email, password])

    if (result.rowCount === 0) {
        console.log("Invalid email or password" )
        return
    }

    const cookieStore = await cookies()
    cookieStore.set("auth-user", String(result.rows[0].id))

    console.log("User logged in successfully")
    redirect("/")
}