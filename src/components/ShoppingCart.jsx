import { useContext } from "react";
import { MyContext } from "./store.jsx";
import CartHeader from "./CartHeader.jsx";
import CartItem from "./CartItem.jsx";
import CartFooter from "./CartFooter.jsx";
import RemoveShoppingCartIcon from "@mui/icons-material/RemoveShoppingCart";

function ShoppingCart() {
  const { open, cartItems } = useContext(MyContext);

  return (
    <div
      role="dialog"
      className={`
        fixed top-0 right-0
        w-full max-w-[400px]
        h-full bg-white
        flex flex-col
        transition-transform duration-500
        ${open ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <CartHeader />

      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center opacity-70">
          <RemoveShoppingCartIcon className="text-9xl!" />
          <span>No items in your cart!</span>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto pb-28">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}
{cartItems.length > 0 && <CartFooter />}
    </div>
  );
}
export default ShoppingCart;