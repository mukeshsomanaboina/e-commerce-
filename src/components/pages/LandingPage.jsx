import React from 'react';
import Products from '../stores/Products';
import Navbar from '../stores/navbar';

const LandingPage = () => {
  return (
    <div>
      <Navbar/>
        <Products/>
    </div>
  )
}

export default LandingPage