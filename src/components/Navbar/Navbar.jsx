import React, { useState, useContext, useRef, useEffect } from "react";

import { IoMdSearch } from "react-icons/io";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { CartContext } from "../../context/CartContext";
import Cart from "../Cart/Cart";
import { FaCaretDown } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import DarkMode from "./DarkMode";
import Popup from "../Popup/Popup";
import Admindashboard from "../Admin/Admindashboard";

const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top Rated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kitchen",
    link: "/#",
  },
  {
    id: 3,
    name: "Furnitures",
    link: "/#",
  },
  {
    id: 3,
    name: "Electronics",
    link: "/#",
  },
];

const DropdownLinks = [
  {
    id: 1,
    name: "Trending Products",
    link: "/#",
  },
  {
    id: 2,
    name: "Sofa",
    link: "/#",
  },
  {
    id: 3,
    name: "Microwave",
    link: "/#",
  },
];

const Navbar = ({ handleOrderPopup, products, setProducts }) => {
  const { cart, increaseQty, decreaseQty, clearCart } = useContext(CartContext);
  const [showCart, setShowCart] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [showAdminSuccess, setShowAdminSuccess] = useState(false);
  const [adminPopupMsg, setAdminPopupMsg] = useState("");
  const [adminPopupType, setAdminPopupType] = useState("success");
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  // products and setProducts are already destructured from props in the function signature
  const [newProduct, setNewProduct] = useState({ title: "", price: "", category: "", desc: "", rating: "", img: "" });
  const [editProductId, setEditProductId] = useState(null);

  // Cart dropdown logic moved to Cart.jsx

  // Load products from Products.jsx if available
  // No need to load products from Products.jsx, products/setProducts come from App.jsx

  // Update Products.jsx state when products change (for demo, not persistent)
  const handleAddProduct = () => {
    setProducts([...products, { ...newProduct, id: Date.now() }]);
    setNewProduct({ title: "", price: "", category: "", desc: "", rating: "", img: "" });
  };
  const handleDeleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };
  // Persist products to localStorage
  React.useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  React.useEffect(() => {
    const stored = localStorage.getItem('products');
    if (stored) setProducts(JSON.parse(stored));
  }, []);
  const handleEditProduct = (id) => {
    setEditProductId(id);
    const prod = products.find(p => p.id === id);
    setNewProduct({ ...prod });
  };
  const handleUpdateProduct = () => {
    setProducts(products.map(p => p.id === editProductId ? { ...newProduct, id: editProductId } : p));
    setEditProductId(null);
    setNewProduct({ title: "", price: "", category: "", desc: "", rating: "", img: "" });
  };

  return (
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40">
      {/* upper Navbar */}
      <div className="bg-primary/40 py-2">
        <div className="container flex justify-between items-center">
          <div>
         <a href="#" className="font-bold text-2xl sm:text-3xl flex items-center gap-2">
   <AiFillHome className="text-3xl text-primary" />
  HOMESPHERE
</a>

          </div>

          {/* search bar */}
          <div className="flex justify-between items-center gap-4">
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="search"
                className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-primary dark:border-gray-500 dark:bg-gray-800  "
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            {/* Cart and User buttons */}
            <div className="relative flex items-center gap-2">
              <Cart showCart={showCart} setShowCart={setShowCart} />
              <button
                onClick={() => setShowUserModal(true)}
                className="bg-white text-primary rounded-full p-2 shadow hover:bg-primary hover:text-white transition"
                title="User Account"
              >
                <FaUser className="text-xl" />
              </button>
            </div>
            {/* Admin login and dashboard logic moved to Admindashboard.jsx */}
            <Admindashboard
              showUserModal={showUserModal}
              setShowUserModal={setShowUserModal}
              showAdminDashboard={showAdminDashboard}
              setShowAdminDashboard={setShowAdminDashboard}
              newProduct={newProduct}
              setNewProduct={setNewProduct}
              editProductId={editProductId}
              handleUpdateProduct={handleUpdateProduct}
              handleAddProduct={handleAddProduct}
              products={products}
              handleEditProduct={handleEditProduct}
              handleDeleteProduct={handleDeleteProduct}
            />
            {/* Darkmode Switch */}
            <div>
              <DarkMode />
            </div>
        </div>
      </div>
      {/* lower Navbar */}
      <div data-aos="zoom-in" className="flex justify-center">
        <ul className="sm:flex hidden items-center gap-4">
          {Menu.map((data) => (
            <li key={data.id}>
              <a
                href={data.link}
                className="inline-block px-4 hover:text-primary duration-200"
              >
                {data.name}
              </a>
            </li>
          ))}
          {/* Simple Dropdown and Links */}
          <li className="group relative cursor-pointer">
            <a href="#" className="flex items-center gap-[2px] py-2">
              Trending Products
              <span>
                <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
              </span>
            </a>
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a
                      href={data.link}
                      className="inline-block w-full rounded-md p-2 hover:bg-primary/20 "
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
    </div>
  );
};

export default Navbar;
