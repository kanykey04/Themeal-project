import React from 'react'
import AzbukaData from '../../data/AzbukaData'
import {Link} from 'react-router-dom'
import "./Azbika.css"

const SearchByAre = "www.themealdb.com/api/json/v1/1"

function Azbuk() {
  return (
    <div className='card1'>
    
      {
        AzbukaData.map((item) => (
            
            <Link className='azbuka-letter' to={`azbuka/${item.link}`} key={item.id}>
                <p className='azbuka-slash'>{ `${item.title}`}</p>
                 <img src={`${SearchByAre}/${item.image}.png`} alt="" />
            </Link>
        ))
      }
    </div>
  )
}

export default Azbuk