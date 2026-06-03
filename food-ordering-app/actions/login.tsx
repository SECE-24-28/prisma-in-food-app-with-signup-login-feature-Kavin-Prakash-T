'use server'

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import prisma from "../lib/prisma" 

export default async function login(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    console.log("Logging in user")

    const user = await prisma.user.findFirst({
        where: {
            email: email,
            password: password,
        },
        select: {
            id: true, 
            username: true,
            email: true,
        },
    })

    if (!user) {
        console.log("Invalid email or password")
        return
    }

    const cookieStore = await cookies()
    cookieStore.set("auth-user", String(user.id))

    console.log("User logged in successfully")
    redirect("/")
}
