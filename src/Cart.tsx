import { useState } from "react";

const Cart = () => {
  const [cart, setCart] = useState(0);
  const handleCounter = () => {
    const add = cart + 1;
    setCart(add);
  };

  const handleRemove = () => {
    if (cart > 0) {
      setCart(cart - 1);
    }
  };

  return (
    <div>
      <h1>Shopping Cart</h1>
      <h3>Items in the cart: {cart}</h3>
      <button onClick={() => handleCounter()}>Add one more to Cart</button>
      <button onClick={() => handleRemove()}>Remove Item</button>
    </div>
  );
};

export default Cart;
