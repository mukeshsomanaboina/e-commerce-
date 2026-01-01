import React from 'react'
import {mobilesData} from '../data/mobiles';

const Mobiles = () => {
    const firstFiveImages = mobilesData.slice(0,5   ) 


  return (
<>
<h2>Mobiles</h2>
<div className='proSection'>
    {
        firstFiveImages.map((item)=>{
            return(
                <div className='imgBox'>
                    <img className='proImage' src={item.image} alt=''/>
                </div>
            )
        })
    }
</div>
</>
  )
}

export default Mobiles