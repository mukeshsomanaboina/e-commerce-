import React, { useState } from 'react'
import { mobilesData } from '../data/mobiles'
import Navbar from '../stores/navbar'
import { Link } from 'react-router-dom'

const MobilesPage = () => {
const[selectedProduct, setSelectedProduct] = useState([])

const brandHandler=(mango)=>{
    if(selectedProduct.includes(mango)){
        setSelectedProduct(selectedProduct.filter(item => item !== mango))}
        else{
            setSelectedProduct([...selectedProduct, mango])
        }
    }

const filteredProduct = selectedProduct.length===0?
mobilesData:mobilesData.filter((orange)=>selectedProduct.includes(orange.brand))


return (
<>
<Navbar/>
<div className="fullPage">

<div className="pro-selected">
    {mobilesData.map((phone)=>{
            return( 
                <div className='pro-input'>
                    <label>
                        <input type='checkbox'
                        checked = {selectedProduct.includes(phone.brand)}
                        onChange={()=>brandHandler(phone.brand)}
                        />
                        {phone.brand}
                    </label>
                </div>
            )
        })
    }
</div>

<div className="pageSection">
    {filteredProduct.map((item) => {
        return(
            <div>
                <div className="productBox">
                <Link to={`/mobiles/${item.id}`}>
                <div className="pageImg">
                    <img src={item.image} alt=''/>
                </div>
                </Link>
                <div className="proModel">
                    {item.name}, {item.brand}
                </div>
            </div>
            </div>
        )
    })}

</div>
</div>

</> 
 )
}

export default MobilesPage