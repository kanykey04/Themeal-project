import React from 'react'
import Card from '../Card/Card';
import "./List.css" 

function ProductList({list}) {
    console.log(list);
    
  return (
    <div className='Container flex'>
        {
            list?.map((item) => (
               <Card key={item.idDrink} data={item}/>
            ))
        }
    
    </div>
  )
}


export default ProductList