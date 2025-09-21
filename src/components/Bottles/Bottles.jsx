import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { addItemCartLocalStorage, getCartFromLocalStorage, removeFromLocalStorage } from '../../utilities/localstorage';
import Cart from '../Cart/Cart';

const Bottles = ({bottlesPromise}) => {
  const bottles = use(bottlesPromise)
  // console.log(bottles)

  // useEffect
  useEffect(() => {
  const storedCartIds = getCartFromLocalStorage()
  // console.log(storedCartIds, bottles)

  const storeCart = []

  for(const id of storedCartIds){
    // console.log(id)
    const cartBottle = bottles.find(bottle => bottle.id === id)
    if(cartBottle){
      storeCart.push(cartBottle)
    }
  }

  // console.log('stored cart', storeCart)
  setcart(storeCart)
  }, [bottles])


  const [cart, setcart] = useState([])

  const handleAddtoCart = (bottle)=> {
  // console.log(bottle)
    const newCart = [...cart, bottle] 
    setcart(newCart)
    //save the bottle in the stroage
    addItemCartLocalStorage(bottle.id)
  }

  const handleRemoveFromCart = id => {
    // console.log('remove item form the cart', id)
    const remainingCart = cart.filter(bottle => bottle.id !== id)
    setcart(remainingCart)
    removeFromLocalStorage(id)
  }
  return (
    <div >
      <h3>Bolltes : {bottles.length}</h3>
      <h3>Added to Cart : {cart.length}</h3>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
 <div className='bottle-container'>
      {
      bottles.map(bottle => 
      <Bottle
       key={bottle.id} handleAddtoCart={handleAddtoCart} bottle={bottle}>

      </Bottle>)
     }
 </div>
    </div>
  );
};

export default Bottles;