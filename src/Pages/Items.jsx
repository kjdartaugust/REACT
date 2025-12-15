import React from 'react'
import { Link } from 'react-router-dom'

const foodItems = [
  {name: 'tacos', id: 1},
  {name: 'Yuminoodles', id: 2},
  {name: 'Jollof', id: 3},
  {name: 'Carrot', id: 4},
  {name: 'Beans', id: 5},
]

export default function Items() {
  return <div>

    {foodItems.map((item) => {
      return(
      <div key={item.id}>
       <Link to={"/items/" + item.id}>
        <h1>{item.name}</h1>
       </Link>
        </div>
    )
    })}
    <h1>Items</h1>
    {/* <Link to="/about">About</Link> */}
  </div>
}

//to={`/items/${item.id}`}