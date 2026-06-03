'use server'

import { redirect } from "next/navigation"
import pool from "../lib/db"

export default async function signup(formData:FormData){
    const username=formData.get("username")
    const email=formData.get("email")
    const password=formData.get("password")

    console.log("Saving user details")

    await pool.query("INSERT INTO users (username, email, password) VALUES ($1, $2, $3)", [username, email, password])
    console.log("User details saved successfully")
     redirect("/")
}