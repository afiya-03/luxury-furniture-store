import { useContext } from "react";

import WishlistContext from "../context/WishlistContext";


function Wishlist(){


const {

wishlist,

removeFromWishlist

}=useContext(WishlistContext);



return(


<div className="wishlist-container">


<h1>

❤️ My Wishlist

</h1>



<div className="wishlist-grid">



{

wishlist.length === 0 ?


<h2>No Wishlist Items</h2>


:


wishlist.map((item)=>(



<div

className="wishlist-card"

key={item.id}

>


<img

src={item.images[0]}

alt={item.name}

className="wishlist-image"

/>



<h2>

{item.name}

</h2>



<p>

₹{item.price}

</p>




<button

onClick={()=>removeFromWishlist(item.id)}

>

Remove ❤️

</button>



</div>



))


}



</div>



</div>


);


}



export default Wishlist;