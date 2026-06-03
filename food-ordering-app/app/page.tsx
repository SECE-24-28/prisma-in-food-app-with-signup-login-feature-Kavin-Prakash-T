"use client"

import { useState,useEffect } from "react"
import {Food } from "../app/search/page"
import fetchFoods from "@/actions/fetchFoods"
import Productcard from "@/components/Productcard"

export default function Home() {

   const [foods,setFoods]=useState<Food[]>([])
    
   useEffect(()=>{
      async function loadFoods() {
        const food = await fetchFoods();
        setFoods(food || []); 
    }
    loadFoods();
   },[])
  return (
    <>{
    foods.map((food)=>(
         <Productcard key={food.id} food={food} />
    ))}
    </>
  );
}
