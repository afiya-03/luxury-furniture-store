import { Helmet } from "react-helmet-async";

function SEO() {
  return (
    <Helmet>

      <title>
        Luxury Furniture Store | Premium Furniture
      </title>

      <meta
        name="description"
        content="Discover luxury furniture crafted for comfort, elegance and modern living."
      />

      <meta
        name="keywords"
        content="Furniture, Sofa, Bed, Chair, Dining Table, Luxury Furniture"
      />

      <meta
        property="og:title"
        content="Luxury Furniture Store"
      />

      <meta
        property="og:description"
        content="Premium furniture for modern homes."
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:image"
        content="/hero.jpg"
      />

    </Helmet>
  );
}

export default SEO;