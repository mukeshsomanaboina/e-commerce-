import React from 'react'
import {computersData} from '../data/computer'
import Navbar from '../stores/navbar'

const ComputersPage = () => {
  return (
<>
<Navbar/>
<div className="pageSection">
  {computersData.map((item) => {
    return(
      <div> 
        <div className="productBox">
          <div className="pageImg">
            <img src={item.image} alt=''/>
          </div>
          <div className="proModel">
            {item.model}, {item.brand}
          </div>
        </div>
             </div>

    )
  })}
</div>
</>  )
}

export default ComputersPage