function Contact() {

  return (

    <section
      className="contact-section"
      data-aos="fade-up"
    >
        <section
id="contact"
className="contact-section"
></section>

      <h2>
        Contact Us
      </h2>

      <div className="contact-box">

        <form>

          <input
            type="text"
            placeholder="Enter Name"
          />

          <input
            type="email"
            placeholder="Enter Email"
          />

          <input
            type="tel"
            placeholder="Enter Phone"
          />

          <textarea
            placeholder="Enter Message"
          ></textarea>

          <button type="submit">
            Submit
          </button>

        </form>





        <div className="contact-info">

          <h3>
            Store Details
          </h3>

          <p>
            📞 Phone: +91 9999999999
          </p>

          <p>
            📧 Email: luxuryfurniture@gmail.com
          </p>

          <p>
            📍 Address: Andhra Pradesh, India
          </p>

        </div>

      </div>

    </section>

  );

}

export default Contact;