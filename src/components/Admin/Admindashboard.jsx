import React, { useState } from "react";
import Popup from "../Popup/Popup";

const Admindashboard = ({
  showUserModal,
  setShowUserModal,
  showAdminDashboard,
  setShowAdminDashboard,
  newProduct,
  setNewProduct,
  editProductId,
  handleUpdateProduct,
  handleAddProduct,
  products,
  handleEditProduct,
  handleDeleteProduct
}) => {
  // Admin login modal state
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [adminError, setAdminError] = useState("");
  const [showAdminSuccess, setShowAdminSuccess] = useState(false);
  const [adminPopupMsg, setAdminPopupMsg] = useState("");
  const [adminPopupType, setAdminPopupType] = useState("success");

  // Admin login modal
  if (showUserModal) {
    return (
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
              setAdminPopupMsg('Admin login successful!');
              setAdminPopupType('success');
              setShowAdminSuccess(true);
              setTimeout(() => {
                setShowAdminSuccess(false);
                setShowUserModal(false);
                setShowAdminDashboard(true);
              }, 2000);
            } else {
              setAdminError('Invalid credentials');
              setAdminPopupMsg('Invalid admin credentials!');
              setAdminPopupType('error');
              setShowAdminSuccess(true);
              setTimeout(() => setShowAdminSuccess(false), 2000);
            }
          }}>
            <input type="email" placeholder="Admin Email" className="border rounded px-3 py-2" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
            <input type="password" placeholder="Admin Password" className="border rounded px-3 py-2" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
            {adminError && <span className="text-red-500 text-sm">{adminError}</span>}
            <button type="submit" className="bg-primary text-white py-2 rounded">Login</button>
          </form>
          {showAdminSuccess && (
            <Popup show={showAdminSuccess} setShow={setShowAdminSuccess} message={adminPopupMsg} type={adminPopupType} />
          )}
        </div>
      </div>
    );
  }

  // Admin dashboard
  if (showAdminDashboard) {
    return (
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
            <select className="border rounded px-2 py-1" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
              <option value="">Select Category</option>
              <option value="Furniture">Furniture</option>
              <option value="Electronics">Electronics</option>
              <option value="Kitchen">Kitchen</option>
            </select>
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
    );
  }
  // If neither modal is open, render nothing
  return null;
};

export default Admindashboard;
