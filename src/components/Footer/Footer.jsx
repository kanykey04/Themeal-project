import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
    <div className='f-contain'>


      <div className='f-left'>
      <p>© 2025 TheCocktailDB.  </p>
      <p>Proudly built in the UK </p>
    </div>

    <div className='basi'> <div className='f-orto'>
      <span>Socials:</span>
      <img src="	https://www.themealdb.com/images/facebook_icon.png" alt="" />
      <img src="https://www.themealdb.com/images/twitter_icon.png" alt="" />
      <img src="	https://www.themealdb.com/images/discord_icon.png" alt="" />
    </div>
    <div><img src="	https://www.thecocktaildb.com/images/logo-tsdb.png" alt="" />
    <img src="	https://www.themealdb.com/images/logo-tadb.png" alt="" />
    <img src="	https://www.thecocktaildb.com/images/logo-tmdb.png" alt="" /></div>
    </div>
    <div className='f-right'>
        <a hrew='#'>Missing</a>
      <a href="#">About</a>
      <a href="#">Faq</a>
      <a href="#">Contact</a>
   </div>
    </div>
    </footer>
  )
}

export default Footer
