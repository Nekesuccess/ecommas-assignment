import React, { useEffect, useState } from 'react'
import "./Product.css"

const Product = () => {

  const [product, setProduct] = useState()
  const Base_URL = "https://api.escuelajs.co/api/v1/products"
  

  const getIteam = async () => {
    try{
      const res =await fetch(Base_URL, {method: "GET"
      })
      const newData =await res.json();
      setProduct(newData)
      console.log(newData)
    }catch(error){
      console.log(error)
    }
  }

  
  
  useEffect(()=> {
    getIteam()
  }, [])

  return (
    <>
      <div className="product_cotainer">
        <div className="product_header">
            <h2>E-Commerce Product Gallery</h2>
            <p>Giving the best our store</p>
        </div>
        <div className="product_div">
            <div className="product_rapper">
              {
                product?.map((card, index)=> (
                  <div className="product_card" key={index}>
                    <div className="product_image">
                        <img src={card.images} alt="item_image" />
                    </div>
                    <div className="product-discretion">
                        <p>Title: {card.title}</p>
                        <span>Price: {card?.price}</span>
                    </div>
                </div>
                ))
              }
            </div>
        </div>
      </div>
    </>
  )
}

export default Product
