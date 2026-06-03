'use client'

import fetchCartItems from "@/actions/fetchCartItems"
import Link from "next/link"
import { useEffect, useState } from "react"

type CartItem = {
  id: number
  name: string
}

const page = () => {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadCartItems() {
      const cartItems = await fetchCartItems()
      setItems(cartItems)
      setLoading(false)
    }

    loadCartItems()
  }, [])

  return (
    <main>
      <h1>Cart</h1>
      <p>
        <Link href="/search">Go back to search</Link>
      </p>

      {loading ? (
        <p>Loading cart...</p>
      ) : items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default page
