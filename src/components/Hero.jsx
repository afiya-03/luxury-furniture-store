import heroImage from "../assets/hero.jpg";


function Hero(){


return(


<section

id="home"

className="hero"


style={{


backgroundImage:

`linear-gradient(

rgba(0,0,0,0.45),

rgba(0,0,0,0.45)

),url(${heroImage})`


}}



>



<div className="hero-content">



<h1>

Transform Your Home

<br/>

with Premium Furniture

</h1>




<p>

Discover luxury furniture crafted for comfort,

elegance, and modern living.

</p>




<div className="hero-buttons">



<button

className="shop-btn"

onClick={()=>{

document
.getElementById("products")
.scrollIntoView({
behavior:"smooth"
});

}}

>

Shop Now

</button>





<button

className="collection-btn"

onClick={()=>{

document
.getElementById("categories")
.scrollIntoView({
behavior:"smooth"
});

}}

>

Explore Collection

</button>





</div>





</div>




</section>



);


}



export default Hero;