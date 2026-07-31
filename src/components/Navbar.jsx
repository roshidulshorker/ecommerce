import { IoIosSearch, IoMdPerson } from "react-icons/io";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useContext } from "react";
import { MyContext } from "./store.jsx";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { setOpen, cartItems } = useContext(MyContext);
  const cartCount = cartItems.length;
  const navigate = useNavigate();

  return (
    <nav className="flex justify-between items-center py-3 px-7 bg-white text-black shadow-md ">

      {/* Left - Search */}
      <div>
        <IoIosSearch className="text-2xl cursor-pointer hover:text-[#fc8934] transition-all duration-300 scale-105" />
      </div>

      {/* Center - Logo */}
      <a
        href="http://localhost:5173/"
        rel="noopener noreferrer"
        className="flex justify-center"
      >
        <img
          className="w-20"
          src="#"
          alt="Roshidul E-commerce"
        />
      </a>

      {/* Right - Icons */}
      <div className="flex items-center">
        {/* Theme Toggle */}

        {/* Profile */}
        <button onClick={() => navigate("/login")} type="button" aria-label="profile" className="p-2!">
          <IoMdPerson className="text-2xl cursor-pointer hover:text-[#fc8934] transition-all duration-300 scale-105" />
        </button>

        {/* Cart */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative p-2!"
          aria-label="cart"
        >
          <ShoppingCartIcon className="text-2xl cursor-pointer hover:text-[#fc8934] transition-all duration-300 scale-105" />
          {cartCount > 0 && (
            <span className="absolute -top-[-5px] -right-[-5px] bg-[#fc8934] text-white text-xs rounded-full px-1 ">
              {cartCount}
            </span>
          )}
        </button>

      </div>
    </nav>
  );
};

export default Navbar;