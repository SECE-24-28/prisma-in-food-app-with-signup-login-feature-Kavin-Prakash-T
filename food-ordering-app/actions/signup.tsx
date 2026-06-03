'use server'

import { redirect } from "next/navigation"
import prisma from "../lib/prisma"

export default async function signup(formData:FormData){
    const username=formData.get("username")
    const email=formData.get("email")
    const password=formData.get("password")

      if (!username || !email || !password) {
        throw new Error("All fields are required")
    }

    console.log("Saving user details")

    await prisma.user.create({
        data: {
            username,
            email,
            password
        }
    })

    console.log("User details saved successfully")
     redirect("/")
}