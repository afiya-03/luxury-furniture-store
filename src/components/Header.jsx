import { useState } from "react";


function Header() {


  const [open, setOpen] = useState(false);



  return (


    <header className="header">


      <h2>
        Luxury Furniture
      </h2>



      <button

        className="menu-btn"

        onClick={() => setOpen(!open)}

      >

        ☰

      </button>





      <nav className={`nav ${open ? "active" : ""}`}>


        <a
          href="#home"
          onClick={() => setOpen(false)}
        >
          Home
        </a>



        <a
          href="#about"
          onClick={() => setOpen(false)}
        >
          About
        </a>




        <a
          href="#products"
          onClick={() => setOpen(false)}
        >
          Products
        </a>




        <a
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Contact
        </a>



      </nav>



    </header>


  );

}



export default Header;