import React from 'react'
import { Link } from 'react-router-dom'
import './Banner.css'

function Banner() {
    return (
        <div className='content'>
            <img className='supchik' src="	https://www.thecocktaildb.com/images/cocktail_right.png" alt="" />
            <h1 className='Welcome'>Welcome to TheCocktailDB</h1>
            <section className='sect1'>
                <p className='text'>
                    An open, crowd-sourced database of drinks and cocktails from around the world.
                    <br />
                    We also offer a  <a href="/api.php">free coctail API</a>   for anyone wanting to use it.
                </p>
                <div className='Link'>
                    <Link to="/about" className='free'><p>Free API</p></Link>
                    <Link to="/" className='Go'><p>Go Premium</p></Link>
                </div>
                <div className='text'>
                    <p>
                        Click above to upgrade the free Coctail API to premium for <a href="/api.php"><a href="https://www.paypal.com/ncp/payment/88VWXR6UMH2B2">$10 lifetime one-off</a></a>
                    </p>
                    <p>
                        Currently 248 supporters.
                    </p>
                    <img className='img' src="https://www.thecocktaildb.com/images/cocktail_right.png" alt="" />
                </div>
                <hr className='Line' />
                <input className='input' type="text" placeholder='Search for a Coctail...' />
                  <div className='kani'>
                <div className='name'>
                    <img className='meali' src="	https://www.thecocktaildb.com/images/icons/cocktail-logo.png" alt="" />
                    <p className='meal'><span>Total Drinks</span> 636</p>
                </div>
              
                <div className='name'>
                    <img className='meali' src="		https://www.thecocktaildb.com/images/icons/ingredient-logo.png" alt="" />
                    <p className='meal'><span>Total Ingredient</span>489</p>
                </div>
                <div className='name'>
                    <img className='meali' src="https://www.thecocktaildb.com/images/icons/image2.png" alt="" />
                    <p className='meal'><span>Drink Images:</span>636(93cc)</p>
                </div>
                </div>
            </section>
        </div>
    )
}

export default Banner