import {Food } from "../app/search/page"
import submitAddToCart from "@/actions/submitAddToCart"

const Productcard = ({ food }: { food: Food }) => {

  const submitAddToCartwithId=submitAddToCart.bind(null,food.id)
  return (
    <div key={food.id} className="p-4 border">
      <h2>{food.name}</h2>
      <p>Price: ${food.price}</p>
      <button onClick={submitAddToCartwithId}>Add to Cart</button>
    </div>
  )
}

export default Productcard