import { useState } from "react";
import WishlistContext from "./WishlistContext";


function WishlistProvider({children}){


const [wishlist,setWishlist] = useState(()=>{


const saved = localStorage.getItem("wishlist");


return saved
? JSON.parse(saved)
: [];


});




const addToWishlist = (product)=>{


const exists = wishlist.find(

(item)=>item.id === product.id

);



if(!exists){


const updated = [

...wishlist,

product

];


setWishlist(updated);



localStorage.setItem(

"wishlist",

JSON.stringify(updated)

);


}


};






const removeFromWishlist = (id)=>{


const updated = wishlist.filter(

(item)=>item.id !== id

);



setWishlist(updated);



localStorage.setItem(

"wishlist",

JSON.stringify(updated)

);


};






const isWishlist = (id)=>{


return wishlist.some(

(item)=>item.id === id

);


};





return(


<WishlistContext.Provider


value={{

wishlist,

addToWishlist,

removeFromWishlist,

isWishlist

}}



>


{children}


</WishlistContext.Provider>


);


}



export default WishlistProvider;