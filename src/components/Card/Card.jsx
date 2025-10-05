import React from 'react'
import "./Card.css"
import { Link } from 'react-router-dom'

function Card({data}) {
  return (
    <div >
      <div className='card'>
       
    <img src={data.strDrinkThumb} alt="" />
    <p>{data.strDrink}</p>
      </div>
    </div>
  )
}

export default Card
