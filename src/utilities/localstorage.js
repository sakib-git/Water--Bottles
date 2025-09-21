const getCartFromLocalStorage = () => {
  const sotredCartString = localStorage.getItem('cart')

  if(sotredCartString){
    const storedCart = JSON.parse(sotredCartString)
    return storedCart;
  }
  return []
}

const saveCartToLocalStorage = cart => {
  const cartStringified = JSON.stringify(cart)
  localStorage.setItem('cart', cartStringified)
}
const addItemCartLocalStorage = id => {
  const cart = getCartFromLocalStorage()
  // cart.push(id)
  const newCart = [...cart, id]
  // save new cart to the local storage
  saveCartToLocalStorage(newCart)
}

const removeFromLocalStorage = id => {
  const storedCart = getCartFromLocalStorage()
  const remainingCart = storedCart.filter(storedId => storedId !== id)
  saveCartToLocalStorage(remainingCart)
}

export {getCartFromLocalStorage, addItemCartLocalStorage, removeFromLocalStorage}