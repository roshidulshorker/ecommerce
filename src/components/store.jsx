import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";

const MyContext = createContext();

function MyProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  // Cart state and function to add items to cart
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(savedCart);
  }, []);

  const addCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      let updatedCart;

      if (existingItem) {
        toast.error("Already in cart", {
          duration: 1000,
          style: { background: "#fc8934", color: "#fff" },
        });

        updatedCart = prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        updatedCart = [...prevItems, { ...product, quantity: 1 }];
        toast.success("Added to cart", {
          duration: 2000,
          style: { background: "#51a351", color: "#fff" },
        });
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  };

  // increment quantity
  const increaseQuantity = (id) => {
    setCartItems((prevItems) => {
      const updatedCart = prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  };
  // decrement quantity
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) => {
      const updatedCart = prevItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(item.quantity - 1, 1),
            }
          : item,
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  };
  // remove item from cart
  const removeCartItem = (id) => {
    setCartItems((prevItems) => {
      const updatedCart = prevItems.filter((item) => item.id !== id);

      localStorage.setItem("cart", JSON.stringify(updatedCart));

      return updatedCart;
    });
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const value = {
    products,
    setProducts,
    loading,
    setLoading,
    fetchData,
    open,
    setOpen,
    cartItems,
    setCartItems,
    addCart,
    increaseQuantity,
    decreaseQuantity,
    removeCartItem,
  };

  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
}

export { MyContext, MyProvider };
