import { useEffect, useState } from "react";



function Counter({ number }) {

  const [count, setCount] = useState(0);

  useEffect(() => {

    let start = 0;

    const interval = setInterval(() => {

      start += Math.ceil(number / 100);

      if (start >= number) {
        start = number;
        clearInterval(interval);
      }

      setCount(start);

    }, 20);

    return () => clearInterval(interval);

  }, [number]);

  return <>{count}</>;
}





function Statistics() {

  return (

    <section className="stats-section">

      <h2>
        Our Achievements
      </h2>

      <div className="stats-grid">

        <div
          className="stat-card"
          data-aos="zoom-in"
        >
          <h1>
            <Counter number={5000} />+
          </h1>

          <p>
            Customers
          </p>
        </div>





        <div
          className="stat-card"
          data-aos="zoom-in"
        >
          <h1>
            <Counter number={25000} />+
          </h1>

          <p>
            Products Sold
          </p>
        </div>





        <div
          className="stat-card"
          data-aos="zoom-in"
        >
          <h1>
            <Counter number={15} />+
          </h1>

          <p>
            Years Experience
          </p>
        </div>





        <div
          className="stat-card"
          data-aos="zoom-in"
        >
          <h1>
            <Counter number={100} />+
          </h1>

          <p>
            Cities Served
          </p>
        </div>

      </div>

    </section>

  );

}

export default Statistics;