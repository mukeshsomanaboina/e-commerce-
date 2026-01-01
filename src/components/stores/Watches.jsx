import React from 'react'
import { watchData } from '../data/watch'


const Watches = () => {
    const firstFiveImages = watchData.slice(0,5)

  return (
<>
   <h1>Watches</h1>
    <div className="proSection">
        {
            firstFiveImages.map((item)=>{
                return(
                    <div className="imageBox">
                        <img className='proImage' src={item.image} alt=''/>
                    </div>
                )
            })
        }
    </div>
</>  )
}

export default Watches