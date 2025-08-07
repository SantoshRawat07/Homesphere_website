import React, { useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";

const Popup = ({ show, setShow, message = "Success", type = "success" }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        setShow(false);
      }, 3000); // auto-close in 3 sec
      return () => clearTimeout(timer);
    }
  }, [show, setShow]);

  return (
    show && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div
          className={`bg-white dark:bg-gray-900 text-center p-6 rounded-md shadow-lg w-[300px] relative border-l-4 ${
            type === "success"
              ? "border-green-500"
              : type === "error"
              ? "border-red-500"
              : "border-blue-500"
          }`}
        >
          <IoCloseOutline
            className="absolute top-2 right-2 text-2xl cursor-pointer text-gray-600 hover:text-black"
            onClick={() => setShow(false)}
          />
          <h2 className="text-lg font-semibold mb-2">
            {type === "success"
              ? "Success ✅"
              : type === "error"
              ? "Error ❌"
              : "Info ℹ️"}
          </h2>
          <p className="text-sm text-gray-700 dark:text-gray-300">{message}</p>
        </div>
      </div>
    )
  );
};

export default Popup;
