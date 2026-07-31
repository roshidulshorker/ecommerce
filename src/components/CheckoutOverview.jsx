import { useContext } from "react";
import { MyContext } from "../components/store.jsx";
import CloseIcon from "@mui/icons-material/Close";

function CheckoutOverview({ item }) {
  const { removeCartItem, decreaseQuantity, increaseQuantity } = useContext(MyContext);

  return (
    <>
      <hr className="my-4 border-gray-300" />
                <div key={item.id} className="flex items-center gap-3  ">
                  {/* Product Image */}
                  <figure className="w-15 h-15 shrink-0 border rounded overflow-hidden p-2 border-gray-300">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </figure>
                  {/* Product Details */}
                  <section className="flex-1">
                    <h3 className="font-semibold truncate max-w-[20ch]">
                      {item.title}
                    </h3>
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex justify-between items-center gap-1 border rounded-full border-gray-300 h-6">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          className="py-0! px-2! border-r border-gray-300 rounded-r-none! w-5 flex items-center justify-center"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="font-medium">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          className="py-0! px-2! border-l border-gray-300 rounded-l-none! w-5 flex items-center justify-center"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm">
                        {`x ${item.price.toFixed(2)} = ${(item.price * item.quantity).toFixed(2)}`}
                      </p>
                    </div>
                  </section>
                  <button
                    type="button"
                    onClick={() => removeCartItem(item.id)}
                    className="hover:scale-105 transition-all duration-300 p-1!"
                    aria-label="Remove product"
                  >
                    <CloseIcon className="text-gray-500" />
                  </button>
                </div>
    </>
  )
}

export default CheckoutOverview
