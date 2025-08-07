import React, { useContext, useRef, useEffect } from "react";
import { CartContext } from "../../context/CartContext";
import { FaCartShopping } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const Cart = ({ showCart, setShowCart }) => {
  const { cart, increaseQty, decreaseQty, clearCart } = useContext(CartContext);
  const cartRef = useRef();
  const navigate = useNavigate();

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
  }, [showCart, setShowCart]);

  return (
    <>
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
      {showCart && (
        <div ref={cartRef} className="fixed top-[50px] right-6 w-[320px] max-h-[400px] overflow-y-auto bg-white dark:bg-gray-800 shadow-lg rounded-md z-[9999] p-4 border border-gray-200 dark:border-gray-700">
          <button className="absolute top-2 right-2 text-xl text-gray-500 hover:text-primary" onClick={() => setShowCart(false)}>&times;</button>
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
                        <button onClick={() => decreaseQty(item.id)} className="px-2 py-0.5 bg-gray-200 dark:bg-black dark:text-white rounded text-sm">-</button>
                        <span className="font-bold text-primary">{item.quantity}</span>
                        <button onClick={() => increaseQty(item.id)} className="px-2 py-0.5 bg-gray-200 dark:bg-black dark:text-white rounded text-sm">+</button>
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
                <button className="w-full bg-green-500 text-white py-1 rounded mb-2 hover:bg-green-600 transition" onClick={() => { setShowCart(false); navigate('/checkout'); }}>Checkout</button>
                <button className="w-full bg-primary text-white py-1 rounded hover:bg-primary/80 transition" onClick={() => {clearCart(); alert('Order placed!')}}>Order Now</button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default Cart;
