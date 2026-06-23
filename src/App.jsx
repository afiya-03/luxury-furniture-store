import { BrowserRouter, Routes, Route } from "react-router-dom";


// Context

import CartProvider from "./context/CartProvider";
import WishlistProvider from "./context/WishlistProvider";
import ThemeProvider from "./context/ThemeProvider";


// Components

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Categories from "./components/Categories";
import ProductGallery from "./components/ProductGallery";
import Reviews from "./components/Reviews";
import Statistics from "./components/Statistics";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";
import BackToTop from "./components/BackToTop";
import ThemeToggle from "./components/ThemeToggle";
import SEO from "./components/SEO";


// Pages

import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";





function Home(){

return(

<>

<SEO />

<ThemeToggle />

<Header />

<Hero />

<About />

<Categories />

<ProductGallery />

<Reviews />

<Statistics />

<Contact />

<Footer />

<WhatsApp />

<BackToTop />

</>

);

}





function App(){

return(

<ThemeProvider>


<CartProvider>


<WishlistProvider>


<BrowserRouter>


<Routes>


<Route

path="/"

element={<Home />}

/>



<Route

path="/product/:id"

element={<ProductDetails />}

/>



<Route

path="/wishlist"

element={<Wishlist />}

/>


</Routes>


</BrowserRouter>


</WishlistProvider>


</CartProvider>


</ThemeProvider>


);

}



export default App;