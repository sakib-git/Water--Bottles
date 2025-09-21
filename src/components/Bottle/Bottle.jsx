import React from 'react';
import './Bottle.css'

const Bottle = ({bottle, handleAddtoCart}) => {
  // console.log(bottle)
  // console.log(handleAddtoCart)
   const {img, name ,price, stock} = bottle
  return (
    <div className='card bottle'>
      <img src={img} alt="" />
      <h3>Name : {name}</h3>
      <p>${price}</p>
      <p>{stock} remaining</p>
      <button onClick={() => handleAddtoCart(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;