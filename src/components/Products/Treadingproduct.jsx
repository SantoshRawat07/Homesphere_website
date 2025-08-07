import React, { useEffect, useRef, useState, useContext } from 'react';
import Popup from '../Popup/Popup';
import { FaStar } from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';
import ImgSofa from '../../assets/sofa.jpeg';
import ImgFridge from '../../assets/fridge.jpg';
import ImgMicrowave from '../../assets/microwave.jpeg';
import ImgChair from '../../assets/chair.jpeg';
import ImgAC from '../../assets/ac.jpeg';
import ImgTV from '../../assets/tv.jpeg';
import ImgWashing from '../../assets/washingmachine.jpeg';
import ImgTable from '../../assets/table.jpg';

const products = [
  { id: 1, name: 'Luxury Sofa', price: 22000, rating: 4.9, image: ImgSofa },
  { id: 2, name: 'Double Door Fridge', price: 45000, rating: 4.7, image: ImgFridge },
  { id: 3, name: 'Microwave Oven', price: 10000, rating: 4.6, image: ImgMicrowave },
  { id: 4, name: 'Split AC 1.5 Ton', price: 55000, rating: 4.8, image: ImgAC },
  { id: 5, name: 'LED TV 43 inch', price: 35000, rating: 4.5, image: ImgTV },
  { id: 6, name: 'Recliner Chair', price: 18000, rating: 4.4, image: ImgChair },
  { id: 7, name: 'Washing Machine', price: 28000, rating: 4.6, image: ImgWashing },
  { id: 8, name: 'Wooden Table', price: 15000, rating: 4.3, image: ImgTable },
];

const TrendingProductSlider = () => {
  const [sortedProducts, setSortedProducts] = useState(products);
  const [sortKey, setSortKey] = useState('');
  const sliderRef = useRef(null);
  const intervalRef = useRef(null);
  const { addToCart } = useContext(CartContext);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [popupType, setPopupType] = useState("success");

  const handleAddToCart = (product) => {
    // Map product fields to match cart expectations
    const cartProduct = {
      ...product,
      title: product.name,
      img: product.image,
    };
    addToCart(cartProduct);
    setPopupMsg(`${product.name} added to cart!`);
    setPopupType("success");
    setShowPopup(true);
  };

  useEffect(() => {
    startAutoSlide();
    return () => clearInterval(intervalRef.current);
  }, []);

  const startAutoSlide = () => {
    intervalRef.current = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 300, behavior: 'smooth' });
      }
    }, 3000);
  };

  const stopAutoSlide = () => {
    clearInterval(intervalRef.current);
  };

  const handleSort = (key) => {
    setSortKey(key);
    const sorted = [...products].sort((a, b) => {
      if (key === 'price') return a.price - b.price;
      if (key === 'rating') return b.rating - a.rating;
      return 0;
    });
    setSortedProducts(sorted);
  };

  return (
    <div className="p-4">
      <Popup show={showPopup} setShow={setShowPopup} message={popupMsg} type={popupType} />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold ml-10">Trending Products</h2>
        <select
          onChange={(e) => handleSort(e.target.value)}
          value={sortKey}
          className="border px-2 py-1 rounded"
        >
          <option value="">Sort By</option>
          <option value="price">Price: Low to High</option>
          <option value="rating">Rating: High to Low</option>
        </select>
      </div>

      <div
        className="flex overflow-x-auto space-x-4 scrollbar-hide"
        ref={sliderRef}
        onMouseEnter={stopAutoSlide}
        onMouseLeave={startAutoSlide}
      >
        {sortedProducts.map((product) => (
          <div
            key={product.id}
            className="min-w-[250px] bg-white rounded-lg shadow-md p-4 flex-shrink-0 hover:scale-105 transition-transform"
          >
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 flex items-center justify-center bg-gray-100 rounded-full overflow-hidden mb-2">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-contain w-28 h-28"
                />
              </div>
              <h3 className="text-lg font-semibold mt-2 text-center">{product.name}</h3>
              <div className="flex items-center justify-center text-yellow-500 mt-1">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < Math.round(product.rating) ? '' : 'text-gray-300'} />
                ))}
                <span className="text-sm text-gray-500 ml-2">({product.rating})</span>
              </div>
              <div className="flex items-center justify-between w-full mt-2">
                <span className="text-primary font-bold">Rs. {product.price}</span>
                <button
                  className="bg-primary text-white py-1 px-4 rounded hover:bg-primary/80 text-sm"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingProductSlider;
