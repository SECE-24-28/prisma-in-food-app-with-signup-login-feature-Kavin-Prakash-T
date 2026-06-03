"use client"

import login from "@/actions/login"
import redirect from "next/"

const page = () => {
  
  return (
    <>
      <h1>Log In</h1>
      <form action={login}>
        <div>
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" placeholder="enter email" required />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" placeholder="enter password" required />
        </div>
        
        <button type="submit" >Log In</button>
        redirect("/")
      </form>
    </>
  )
}

export default page