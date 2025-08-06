import React, { useState, useContext, useRef, useEffect } from "react";

import { IoMdSearch } from "react-icons/io";
import { FaCartShopping, FaUser } from "react-icons/fa6";
import { CartContext } from "../../context/CartContext";
import { FaCaretDown } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";
import DarkMode from "./DarkMode";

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
  const cartRef = useRef();
  const [showUserModal, setShowUserModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [showAdminSuccess, setShowAdminSuccess] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  // products and setProducts are already destructured from props in the function signature
  const [newProduct, setNewProduct] = useState({ title: "", price: "", category: "", desc: "", rating: "", img: "" });
  const [editProductId, setEditProductId] = useState(null);

  // Close cart dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setShowCart(false);
      }
    }
    if (showCart) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCart]);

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

            {/* Cart button and dropdown */}
            <div className="relative flex items-center gap-2" ref={cartRef}>
              <button
                onClick={() => setShowCart((prev) => !prev)}
                className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
              >
                <span className="group-hover:block hidden transition-all duration-200">
                  Cart
                </span>
                <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
                {cart.length > 0 && (
                  <span className="ml-1 bg-red-500 text-white rounded-full px-2 text-xs" style={{ marginLeft: "4px" }}>{cart.length}</span>
                )}
              </button>
              <button
                onClick={() => setShowUserModal(true)}
                className="bg-white text-primary rounded-full p-2 shadow hover:bg-primary hover:text-white transition"
                title="User Account"
              >
                <FaUser className="text-xl" />
              </button>
              {showCart && (
                <div className="absolute right-0 mt-2 w-[320px] max-h-[400px] overflow-y-auto bg-white dark:bg-gray-800 shadow-lg rounded-md z-50 p-4">
                  <h3 className="font-bold mb-2 text-primary">Cart Items</h3>
                  {cart.length === 0 ? (
                    <p className="text-sm text-gray-500">Your cart is empty.</p>
                  ) : (
                    <>
                      <ul className="space-y-2">
                        {cart.map((item) => (
                          <li key={item.id} className="flex items-center gap-2 border-b pb-2">
                            <img src={item.img} alt={item.title} className="w-10 h-10 object-cover rounded" />
                            <div className="flex-1">
                              <span className="font-semibold text-sm">{item.title}</span>
                              <div className="text-xs text-gray-400">Rs. {item.price}</div>
                              <div className="flex items-center gap-2 mt-1">
                                <button onClick={() => decreaseQty(item.id)} className="px-2 py-0.5 bg-gray-200 rounded text-sm">-</button>
                                <span className="font-bold text-primary">{item.quantity}</span>
                                <button onClick={() => increaseQty(item.id)} className="px-2 py-0.5 bg-gray-200 rounded text-sm">+</button>
                              </div>
                            </div>
                            <div className="font-bold text-xs text-primary">Rs. {item.price * item.quantity}</div>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 border-t pt-2">
                        <div className="flex justify-between font-bold text-sm mb-2">
                          <span>Total:</span>
                          <span className="text-primary">
                            Rs. {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
                          </span>
                        </div>
                        <button className="w-full bg-green-500 text-white py-1 rounded mb-2 hover:bg-green-600 transition">Checkout</button>
                        <button className="w-full bg-primary text-white py-1 rounded hover:bg-primary/80 transition" onClick={() => {clearCart(); alert('Order placed!')}}>Order Now</button>
                      </div>
                    </>
                  )}
                </div>
              )}
              {/* User Modal */}
              {showUserModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[99999]">
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-[350px] shadow-lg relative">
                    <button className="absolute top-2 right-2 text-xl" onClick={() => setShowUserModal(false)}>&times;</button>
                    <div className="mb-4 flex gap-2 justify-center">
                      <button className={`px-3 py-1 rounded bg-primary text-white`}>Admin Login</button>
                    </div>
                    <form className="flex flex-col gap-3" onSubmit={e => {
                      e.preventDefault();
                      if (adminEmail === 'admin@gmail.com' && adminPassword === 'admin123') {
                        setAdminError('');
                        setShowAdminSuccess(true);
                        setTimeout(() => {
                          setShowAdminSuccess(false);
                          setShowUserModal(false);
                          setShowAdminDashboard(true);
                        }, 2000);
                      } else {
                        setAdminError('Invalid credentials');
                      }
                    }}>
                      <input type="email" placeholder="Admin Email" className="border rounded px-3 py-2" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
                      <input type="password" placeholder="Admin Password" className="border rounded px-3 py-2" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
                      {adminError && <span className="text-red-500 text-sm">{adminError}</span>}
                      <button type="submit" className="bg-primary text-white py-2 rounded">Login</button>
                    </form>
                    {showAdminSuccess && (
                      <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-80 animate-pulse">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-green-600 animate-bounce mb-2">🎉</div>
                          <div className="text-xl font-bold text-primary animate-pulse">Amazing! Admin Login Successful!</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
              {showAdminDashboard && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-[99999]">
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 w-[700px] max-h-[90vh] overflow-y-auto shadow-lg relative">
                    <button className="absolute top-2 right-2 text-xl" onClick={() => setShowAdminDashboard(false)}>&times;</button>
                    <h2 className="text-2xl font-bold text-primary mb-4">Admin Dashboard</h2>
                    <div className="mb-6 flex gap-4">
                      <button className="bg-primary text-white px-4 py-2 rounded" onClick={() => setShowAdminDashboard(false)}>Go to Home Page</button>
                    </div>
                    <h3 className="text-lg font-bold mb-2">Upload New Product</h3>
                    <div className="flex gap-2 mb-4 flex-wrap">
                      <input type="text" placeholder="Title" className="border rounded px-2 py-1" value={newProduct.title} onChange={e => setNewProduct({ ...newProduct, title: e.target.value })} />
                      <input type="text" placeholder="Price" className="border rounded px-2 py-1" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                      <input type="text" placeholder="Category" className="border rounded px-2 py-1" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} />
                      <input type="text" placeholder="Description" className="border rounded px-2 py-1" value={newProduct.desc} onChange={e => setNewProduct({ ...newProduct, desc: e.target.value })} />
                      <input type="text" placeholder="Rating" className="border rounded px-2 py-1" value={newProduct.rating} onChange={e => setNewProduct({ ...newProduct, rating: e.target.value })} />
                      <input type="text" placeholder="Image URL" className="border rounded px-2 py-1" value={newProduct.img} onChange={e => setNewProduct({ ...newProduct, img: e.target.value })} />
                      {editProductId ? (
                        <button className="bg-green-500 text-white px-4 py-1 rounded" onClick={handleUpdateProduct}>Update</button>
                      ) : (
                        <button className="bg-primary text-white px-4 py-1 rounded" onClick={handleAddProduct}>Upload</button>
                      )}
                    </div>
                    <h3 className="text-lg font-bold mb-2">All Products</h3>
                    <table className="w-full text-left mb-4">
                      <thead>
                        <tr className="bg-primary text-white">
                          <th className="p-2">Title</th>
                          <th className="p-2">Price</th>
                          <th className="p-2">Category</th>
                          <th className="p-2">Rating</th>
                          <th className="p-2">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map(prod => (
                          <tr key={prod.id} className="border-b">
                            <td className="p-2">{prod.title}</td>
                            <td className="p-2">{prod.price}</td>
                            <td className="p-2">{prod.category}</td>
                            <td className="p-2">{prod.rating}</td>
                            <td className="p-2 flex gap-2">
                              <button className="bg-yellow-500 text-white px-2 py-1 rounded" onClick={() => handleEditProduct(prod.id)}>Edit</button>
                              <button className="bg-red-500 text-white px-2 py-1 rounded" onClick={() => handleDeleteProduct(prod.id)}>Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

            {/* Darkmode Switch */}
            <div>
              <DarkMode />
            </div>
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
