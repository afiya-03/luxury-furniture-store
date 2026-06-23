import products from "../data/products";
import { Link } from "react-router-dom";


function ProductGallery() {


return (


<section
id="products"
className="product-gallery"
>



<h1 className="gallery-title">
Featured Furniture
</h1>




<div className="products-grid">



{
products.map((product)=>(


<div

className="product-card"

key={product.id}

data-aos="fade-up"

>



<Link to={`/product/${product.id}`}>


<img

src={product.images[0]}

alt={product.name}

className="product-image"

loading="lazy"

/>


</Link>





<div className="product-content">



<h3>

{product.name}

</h3>





<p className="price">

₹{product.price}

</p>






<Link to={`/product/${product.id}`}>


<button className="quick-btn">

View Details

</button>


</Link>





</div>





</div>


))


}



</div>





</section>


);


}



export default ProductGallery;