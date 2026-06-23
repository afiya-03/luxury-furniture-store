function Reviews() {

  const reviews = [

    {
      name: "Rahul",
      title: "Excellent Quality",
      text: "Premium furniture with great finishing and quality."
    },

    {
      name: "Priya",
      title: "Delivered on Time",
      text: "Fast delivery and very good customer service."
    },

    {
      name: "Arjun",
      title: "Amazing Design",
      text: "Modern furniture with beautiful designs."
    }

  ];



  return (

    <section className="reviews-section">

      <h2 className="reviews-title">
        Customer Reviews
      </h2>

      <div className="reviews-grid">

        {reviews.map((review, index) => (

          <div
            className="review-card"
            key={index}
            data-aos="flip-left"
          >

            <h3>
              {review.name}
            </h3>

            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>

            <h4>
              {review.title}
            </h4>

            <p>
              {review.text}
            </p>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Reviews;