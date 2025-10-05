import React, { useState, useEffect } from 'react'
import Bunner from '../Components/Banner/Banner'
import Card from '../components/Card/Card'
import Api from "../components/axios/APIClient"
import ProductList from '../components/ProductList/ProductList'
import Azbuk from '../components/Azbuka/Azbuk'

function Home() {
  const [product, setProduct] = useState([])

  async function getMeal() {
    try {
      const res = await Api.get("search.php?s=margarita") 
      console.log(res.data.drinks) 
      setProduct(res.data.drinks) 
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getMeal()
  }, [])

  return (
    <div>
      <Bunner/>        
      <div className="cards">
        {product.map((item) => (
          <Card key={item.idDrink} data={item}/>
        ))}
      </div>
      <ProductList list={product}/>,
      <Azbuk/>
    </div>
  )
}

export default Home