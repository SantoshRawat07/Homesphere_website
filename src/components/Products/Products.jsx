import React, { useState, useContext } from "react";
import Img1 from "../../assets/sofa.jpeg";
import Img2 from "../../assets/fridge.jpg";
import Img3 from "../../assets/microwave.jpeg";
import Img4 from "../../assets/ac.jpeg";
import Img5 from "../../assets/tv.jpeg";
import Img6 from "../../assets/chair.jpeg";
import Img7 from "../../assets/washingmachine.jpeg";
import Img8 from "../../assets/table.jpg";
import { FaStar } from "react-icons/fa6";
import { CartContext } from "../../context/CartContext";
import Popup from "../Popup/Popup";

export const ProductsData = [
  {
    id: 1,
    img: Img1,
    title: "Luxury Sofa",
    rating: 4.9,
    desc: "Comfortable 3-seater sofa with modern design.",
    price: 22000,
    category: "Furniture",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Img2,
    title: "Double Door Fridge",
    rating: 4.7,
    desc: "Spacious fridge with energy-saving features.",
    price: 45000,
    category: "Kitchen",
    aosDelay: "200",
  },
  {
    id: 3,
    img: Img3,
    title: "Microwave Oven",
    rating: 4.6,
    desc: "Compact microwave ideal for quick meals.",
    price: 10000,
    category: "Kitchen",
    aosDelay: "400",
  },
  {
    id: 4,
    img: Img4,
    title: "Split AC 1.5 Ton",
    rating: 4.8,
    desc: "High-performance AC with fast cooling.",
    price: 55000,
    category: "Electronics",
    aosDelay: "600",
  },
  {
    id: 5,
    img: Img5,
    title: "LED TV 43 inch",
    rating: 4.5,
    desc: "Full HD LED TV with vibrant display.",
    price: 35000,
    category: "Electronics",
    aosDelay: "800",
  },
  {
    id: 6,
    img: Img6,
    title: "Recliner Chair",
    rating: 4.4,
    desc: "Soft and adjustable recliner for relaxation.",
    price: 18000,
    category: "Furniture",
    aosDelay: "1000",
  },
  {
    id: 7,
    img: Img7,
    title: "Washing Machine",
    rating: 4.6,
    desc: "Top load washing machine with quick wash mode.",
    price: 28000,
    category: "Kitchen",
    aosDelay: "1200",
  },
  {
    id: 8,
    img: Img8,
    title: "Wooden Table",
    rating: 4.3,
    desc: "Durable wooden table suitable for dining or work.",
    price: 15000,
    category: "Furniture",
    aosDelay: "1400",
  },
];

const Products = ({ products: adminProducts }) => {
  const [filter, setFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");
  const { addToCart } = useContext(CartContext);
  const [products, setProducts] = useState(adminProducts || ProductsData);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMsg, setPopupMsg] = useState("");
  const [popupType, setPopupType] = useState("success");

  React.useEffect(() => {
    if (adminProducts) setProducts(adminProducts);
  }, [adminProducts]);

  const filteredProducts = filter === "All"
    ? products
    : products.filter((p) => p.category === filter);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.price - b.price;
    if (sortOrder === "highToLow") return b.price - a.price;
    return 0;
  });

  const handleAddToCart = (data) => {
    addToCart(data);
    setPopupMsg(`${data.title} added to cart!`);
    setPopupType("success");
    setShowPopup(true);
  };

  return (
    <div className="mt-14 mb-12">
      <Popup show={showPopup} setShow={setShowPopup} message={popupMsg} type={popupType} />
      <div className="container">
        {/* Header */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">Top Selling Home Appliances</p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">Appliances & Furniture</h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">Explore the best home items for your comfort and convenience.</p>
        </div>

        {/* Filters and Sort */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-4">
            {['All', 'Furniture', 'Kitchen', 'Electronics'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`py-1 px-4 rounded-md border ${filter === cat ? 'bg-primary text-white' : 'bg-gray-200 dark:text-black'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 ml-5 mt-5 md:ml-0 md:mt-0 md:justify-end w-full md:w-auto">
            <label className="text-sm font-medium dark:text-black">Sort by Price:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border px-3 py-1 rounded-md text-sm dark:text-black"
            >
              <option value="none">Price</option>
              <option value="lowToHigh">Low to High</option>
              <option value="highToLow">High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
          {sortedProducts.slice(0, 8).map((data) => (
            <div
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              key={data.id}
              className="w-[250px] space-y-3 border p-3 rounded-md shadow-md text-center bg-white dark:bg-gray-900 dark:text-white"
            >
              <img
                src={data.img}
                alt={data.title}
                className="h-[180px] w-full object-cover rounded-md"
              />

              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-left dark:text-white">{data.title}</h3>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span className="text-sm dark:text-white">{data.rating}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-200 mb-2 text-left">{data.desc}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-primary font-bold dark:text-primary">Rs. {data.price}</p>
                  <button
                    onClick={() => handleAddToCart(data)}
                    className="bg-primary text-white py-1 px-4 rounded-md hover:bg-primary/80"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All
        <div className="flex justify-center">
          <button className="mt-10 bg-primary text-white py-1 px-5 rounded-md">View All</button>
        </div> */}
      </div>
    </div>
  );
};

export default Products;
