import { useState } from "react";
import CartContext from "./CartContext";


function CartProvider({children}) {


  const [cart,setCart] = useState([]);



  const addToCart = (product)=>{


    const newCart = [
      ...cart,
      product
    ];


    setCart(newCart);


    localStorage.setItem(
      "cart",
      JSON.stringify(newCart)
    );


  };



  const removeFromCart = (id)=>{


    const newCart = cart.filter(

      item => item.id !== id

    );


    setCart(newCart);


    localStorage.setItem(
      "cart",
      JSON.stringify(newCart)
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