import React, { useContext, useState } from "react";
import Img1 from "../../assets/fridge.png";
import Img2 from "../../assets/fan.png";
import Img3 from "../../assets/sofaa.png";
import { FaStar } from "react-icons/fa";
import { CartContext } from "../../context/CartContext";
import Popup from "../Popup/Popup";

const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Fridge",
    price: 1200,
    description:
      "Spacious and energy-efficient fridge to keep your food fresh and beverages cool all year round.",
  },
  {
    id: 2,
    img: Img2,
    title: "Fan",
    price: 1500,
    description:
      "High-speed fan with silent operation, perfect for keeping your room comfortable during hot days.",
  },
  {
    id: 3,
    img: Img3,
    title: "Sofa",
    price: 1800,
    description:
      "Modern and stylish sofa designed for maximum comfort and durability, ideal for any living space.",
  },
];
const TopProducts = () => {
  const { addToCart } = useContext(CartContext);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [popupType, setPopupType] = useState("success");
  const handleAddToCart = (data) => {
    addToCart(data);
    setPopupMsg(`${data.title} added to cart!`);
    setPopupType("success");
    setShowPopup(true);
  };
  return (
    <div>
      <Popup show={showPopup} setShow={setShowPopup} message={popupMsg} type={popupType} />
      <div className="container">
        {/* Header section */}
        <div className="text-left mb-24">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Rated Products for you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Most Sell Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Discover our most popular products, trusted for quality and value by thousands of happy customers.
          </p>
        </div>
        {/* Body section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-5 place-items-center">
          {ProductsData.map((data, idx) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              className={`rounded-2xl bg-white dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-[300px]${(idx === 1 || idx === 2) ? ' mt-14' : ''}`}
            >
              {/* image section */}
              <div className="h-[100px]">
                <img
                  src={data.img}
                  alt=""
                  className="max-w-[140px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>
              {/* details section */}
              <div className="p-4 text-center">
                {/* star rating */}
                <div className="w-full flex items-center justify-center gap-1">
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                  <FaStar className="text-yellow-500" />
                </div>
                <h1 className="text-xl font-bold">{data.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2">
                  {data.description}
                </p>
                <div className="mt-2 font-bold text-primary">Rs. {data.price}</div>
                <button
                  className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary"
                  onClick={() => handleAddToCart(data)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
