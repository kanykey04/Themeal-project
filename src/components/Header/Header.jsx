import React, {useState} from 'react'
import "./Header.css"
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

function Header() {
      const [text, setText] = useState("")
    const navigate = useNavigate()

    function handleKeydown(e){
        if(e.keyCode == 13){
            navigate(`/search/${text}`)
            setText("")
        }
    }

  return (
   <div>
            <header className='header'>
                <nav className='nav container'>
                    <img className='logo' src="	https://www.thecocktaildb.com/images/logo.png" alt="" />
                    <div className='nav-right'>
                        <Link className='active' to='/'>Home</Link>
                        <Link to='/api'>Api</Link>
                        <input value={text} onChange={(e)=> setText(e.target.value)}
                         className='search'
                          type="text"
                           placeholder='Search'
                           onKeyDown={handleKeydown} />
                    </div>
                </nav>
            </header>
   </div>
  )
}

export default Header
