import React from 'react'
import { mobilesData } from '../data/mobiles';
import { useParams } from 'react-router-dom';
import Navbar from '../stores/navbar';
import { useCart } from '../context/CartContext';

const MobileSingle = () => {
const{id} = useParams();

const{cartItems, addToCart, buyNow} = useCart()

const product = mobilesData.find((item) => item.id === Number(id))

  return (
    <>
    <Navbar/> 
    <div className="ind-section">
      <div className="ind-image">
        <img src={product.image} alt=''/>
      </div>
     <div className="ind-details space">
      <div className="ind-name">
        <h1>{product.name}</h1>
      </div>
       <div className="ind-brand">
        <h3>{product.brand}</h3>
      </div>
      <div className="ind-price">
        <h2>{product.price}</h2>
      </div>
      <div className="ind-desc">
        <p>{product.description}</p>
      </div>
      <button onClick={()=>addToCart(product)}>Add to cart</button>
      <button onClick={()=>buyNow(product)} className='buy-btn'>Buy Now</button>
     </div>
    </div>
    </>
  )
}

export default MobileSingle;