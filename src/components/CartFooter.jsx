import React from "react";
import { useContext } from "react";
import { MyContext } from "./store.jsx";
import { useNavigate } from "react-router-dom";

function CartFooter() {
  const { cartItems, setOpen } = useContext(MyContext);
  const navigate = useNavigate();
  return (
    <div>
      <div className="w-full p-4 bg-gray-100 fixed bottom-0">
        <p className="text-lg font-semibold mb-2">
          Total: $
          {cartItems
            .reduce((total, item) => total + item.price * item.quantity, 0)
            .toFixed(2)}
        </p>
        <button
          className=" w-full bg-[#fc8934] text-white rounded hover:bg-orange-500 transition-colors duration-300 font-semibold"
          onClick={() => {
            setOpen(false);
            navigate("/checkout");
          }}
        >
          CHECKOUT
        </button>
      </div>
    </div>
  );
}

export default CartFooter;
