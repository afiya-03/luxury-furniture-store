import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";


function ProductDetails() {


  const { id } = useParams();


  const product = products.find(
    (item) => item.id === Number(id)
  );


  const [mainImage, setMainImage] = useState(
    product ? product.images[0] : ""
  );


  if (!product) {

    return (
      <h1>
        Product Not Found
      </h1>
    );

  }



  return (

    <div className="product-details">


      <div className="gallery">


        <img

          src={mainImage}

          alt={product.name}

          className="main-image"

        />



        <div className="thumbnails">


          {
            product.images.map((img,index)=>(


              <img

                key={index}

                src={img}

                alt={product.name}

                className="thumbnail"

                onClick={() => setMainImage(img)}

              />


            ))
          }


        </div>


      </div>




      <div className="details">


        <h1>
          {product.name}
        </h1>


        <h2>
          ₹{product.price.toLocaleString()}
        </h2>


        <p>
          {product.description}
        </p>



        <h3>
          Specifications
        </h3>


        <ul>

        {
          Object.entries(product.specifications)
          .map(([key,value])=>(

            <li key={key}>

              <b>{key}:</b> {value}

            </li>

          ))
        }

        </ul>



        <button>
          Add To Cart
        </button>


        <button>
          Buy Now
        </button>



      </div>



    </div>

  );

}


export default ProductDetails;