import React, {useState, useEffect} from 'react'
import { useParams } from 'react-router-dom'
import apiClient from '../axios/apiClient'
// import ProductList from '../components/ProductList/ProductList'
// import Loading from '../components/Loading/Loading'

function Azbuke() {
    const {are} = useParams()
    const [list, setList] = useState([])
   
    async function getFood() {
        try {
            const res = await apiClient.get(`search.php?f=${are}`)
            console.log(res)
            setList(res.data.meals)
        } catch (error) {
            console.log(error);
        }
        
    }useEffect(() => {
      getFood()
    },[are])
  return (
    <div>
      {/* <ProductList list={list}/> */}
    </div>
  )
}

export default Azbuke