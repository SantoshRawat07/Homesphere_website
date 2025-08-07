import React, { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import Popup from "../Popup/Popup";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", address: "", phone: "", payment: "cash" });
  const [showPopup, setShowPopup] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrder = (e) => {
    e.preventDefault();
    setShowPopup(true);
  };

  // When popup closes, clear cart and go home
  React.useEffect(() => {
    if (!showPopup) return;
    const timer = setTimeout(() => {
      setShowPopup(false);
      clearCart();
      navigate("/");
    }, 2000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line
  }, [showPopup]);

  return (
    <>
      <Popup show={showPopup} setShow={setShowPopup} message="Your order is placed successfully!" type="success" />
      <div className="min-h-screen bg-gray-50 text-gray-800 dark:bg-gray-900 dark:text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <button className="text-blue-600 hover:underline" onClick={() => navigate("/")}>← Back to Home</button>
        <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400">
          <span className="font-semibold text-blue-600">Checkout</span>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Address Form */}
        <div className="w-full lg:w-2/3 bg-white dark:bg-gray-800 p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Shipping Details</h2>
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleOrder}>
            <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input type="text" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600" />
            <input type="text" name="address" placeholder="Address" value={form.address} onChange={handleChange} required className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600 col-span-2" />
            <div className="col-span-2">
              <h3 className="font-semibold mb-2">Payment Method</h3>
              <label className="mr-4">
                <input type="radio" name="payment" value="cash" checked={form.payment === "cash"} onChange={handleChange} className="mr-2" />
                Cash on Delivery
              </label>
              <label>
                <input type="radio" name="payment" value="esewa" checked={form.payment === "esewa"} onChange={handleChange} className="mr-2" />
                Esewa
              </label>
            </div>
            <button type="submit" className="col-span-2 w-full bg-primary text-white py-2 rounded mt-4">Order Now</button>
          </form>
        </div>
        {/* Order Summary */}
        <div className="w-full lg:w-1/3 bg-white dark:bg-gray-800 p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-4 mb-4">
            {cart.length === 0 ? (
              <div className="text-gray-500">No items in cart.</div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3 border-b pb-2">
                  <img src={item.img} alt={item.title} className="w-14 h-14 object-cover rounded" />
                  <div className="flex-1">
                    <div className="font-semibold">{item.title}</div>
                    <div className="text-xs text-gray-400">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-bold text-primary">Rs. {item.price * item.quantity}</div>
                </div>
              ))
            )}
          </div>
          <div className="border-t pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>Rs. {total}</span>
            </div>
            <div className="flex justify-between text-green-600 font-semibold">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span>Rs. {total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
      {/* </div> */}
    </>
  );
};

export default Checkout;
