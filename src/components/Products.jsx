import "./Products.css";
import products from "../data/products";

function Products() {
  return (
    <section className="products">
      <div className="products-container">
        <h2 className="products-title">Featured Products</h2>

        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <h3>{product.name}</h3>

              <p className="price">
                ₹{product.price.toLocaleString()}
              </p>

              <p className="rating">
                ⭐ {product.rating}
              </p>

              <p className="category">
                {product.category}
              </p>

              <button className="btn">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products;