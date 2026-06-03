'use client'

import fetchFoods from "@/actions/fetchFoods";
import Productcard from "@/components/Productcard";
import { useEffect, useState } from "react"

export type Food = {
    id: number,
    name: string,
    price: number,
    category: string
}


const page = () => {
    const [foods, setFoods] = useState<Food[]>([])
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [sort, setSort] = useState("")

    useEffect(() => {
        async function loadFoods() {
            const food = await fetchFoods();
            setFoods(food || []);
        }
        loadFoods();
    }, [])

    const filteredFoods = foods.filter((item) => {
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
        const matchesCategory = category === '' || item.category === category

        return matchesSearch && matchesCategory
    })

    const sortedFoods = [...filteredFoods].sort((a, b) => {
        if (sort === "lth") {
            return a.price - b.price
        }

        if (sort === "htl") {
            return b.price - a.price
        }

        return 0
    })

    return (
        <>
            <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <h1>Category</h1>
            <select name="category" id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="">All Categories</option>
                <option value="veg">Veg</option>
                <option value="non-veg">Non-Veg</option>
            </select>

            <h1>Price</h1>
            <select name="sort" id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="">Random</option>
                <option value="lth">Low to High</option>
                <option value="htl">High to Low</option>
            </select>

            <h1>Food Items</h1>

            {sortedFoods?.map((food) => (
                <Productcard key={food.id} food={food} />
            ))
            }
        </>
    )
}

export default page