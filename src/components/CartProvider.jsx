import { useState } from "react";
import CartContext from "./CartContext";


function CartProvider({ children }) {


  const [cart, setCart] = useState(() => {

    const saved = localStorage.getItem("cart");

    return saved ? JSON.parse(saved) : [];

  });



  const addToCart = (product) => {


    const updated = [...cart, product];


    setCart(updated);


    localStorage.setItem(
      "cart",
      JSON.stringify(updated)
    );


  };



  const removeFromCart = (id) => {


    const updated = cart.filter(
      (item) => item.id !== id
    );


    setCart(updated);


    localStorage.setItem(
      "cart",
      JSON.stringify(updated)
    );


  };



  return (

    <CartContext.Provider

      value={{
        cart,
        addToCart,
        removeFromCart
      }}

    >

      {children}

    </CartContext.Provider>

  );

}


export default CartProvider;