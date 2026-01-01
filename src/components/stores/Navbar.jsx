import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Navbar = () => {
    const {cartItems} = useCart()

  return (
    <>
    <div className='navsection'>
        <div className='title'>
            <Link to='/' style={{ textDecoration: "none", color: "inherit" }}>
            <h1>F-Mart</h1>
             </Link>
             </div>
            
            <div className='search'>
                <input type='text' placeholder='search...'></input>
                 </div>
                <div className='user'>
                    <Link to='/signin'>
                    <div className='user-detail'>
                        <button className='signin-btn'>SignIn</button>
                    </div>
                    </Link>
                    <Link to="/cart">
                    <div className='cart'>Cart <span>{cartItems.length}</span></div>   
                    </Link>                      
        </div>
    </div>

    <div className="subMenu">
        <ul className='underline'>
           <Link to="/mobiles"><li>Mobiles</li></Link> 
           <Link to="/computers"><li>Computers</li></Link>
           <Link to="/books"><li>Books</li></Link>
           <Link to="/watches"><li>Watches</li></Link>
        </ul>
    </div>
    </>
  )
}

export default Navbar