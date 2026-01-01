import React from 'react'
import { booksData } from '../data/books';
import Navbar from '../stores/navbar';

const BooksPage = () => {
  return (
<>
<Navbar/>
<div className="pageSection">
    {booksData.map((item)=>{
        return(
            <div>
                <div className="productBox">
                    <div className="pageImg">
                        <img src={item.image} alt=''/>
                    </div>
                    <div className="proModel">
                        {item.author},{item.country}
                    </div>
                </div>
            </div>
        )
    })}
</div>
</>  )
}

export default BooksPage