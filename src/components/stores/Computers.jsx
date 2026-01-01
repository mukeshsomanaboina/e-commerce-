import React from 'react'
import { computersData } from '../data/computer'

const Computers = () => {
  const firstFiveImages = computersData.slice(0,5)
  return (
    <>
       <h1>Computers</h1>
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

export default Computers