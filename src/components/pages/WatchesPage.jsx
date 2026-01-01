import React from 'react'
import { watchData } from '../data/watch'
import Navbar from '../stores/navbar'

const WatchesPage = () => {
  return (
<>
<Navbar/>
<div className="pageSection">
  {watchData.map((item)=>{
    return(
      <div>
           <div className="productBox">
            <div className="pageImg">
              <img src={item.image} alt=''/>
            </div>
            <div className="proModel">
              {item.name}, {item.brand}
            </div>
           </div>
      </div>
    )
  })}
</div>
</>
  )
}

export default WatchesPage