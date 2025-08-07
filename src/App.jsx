import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Products from "./components/Products/Products";
import AOS from "aos";
import "aos/dist/aos.css";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/Popup";
import TrendingProductSlider from "./components/Products/Treadingproduct";
import Checkout from "./components/Cart/Checkout";
import { Routes, Route } from "react-router-dom";

import { ProductsData } from "./components/Products/Products";

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const [products, setProducts] = React.useState(() => {
    const stored = localStorage.getItem('products');
    return stored ? JSON.parse(stored) : ProductsData;
  });

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
            <Navbar handleOrderPopup={handleOrderPopup} products={products} setProducts={setProducts} />
            <Hero handleOrderPopup={handleOrderPopup} />
            <Products products={products} />
            <TopProducts handleOrderPopup={handleOrderPopup} />
            <Banner />
            <TrendingProductSlider/>
            <Subscribe />
            <Testimonials />
            <Footer />
            <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
          </div>
        }
      />
      <Route path="/checkout" element={<Checkout />} />
    </Routes>
  );
};

export default App;
