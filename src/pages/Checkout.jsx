import { useContext, useState, useEffect } from "react";
import { MyContext } from "../components/store.jsx";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Link,useNavigate } from "react-router-dom";
import CheckoutOverview from "../components/CheckoutOverview.jsx";
import { toast } from "sonner";


function Checkout() {
  const { cartItems } = useContext(MyContext);

  const [shippingAddress, setShippingAddress] = useState("");
  const [subDistrict, setSubDistrict] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      toast.error("No product found in cart", {
          duration: 2000,
          style: { background: "red", color: "#fff" },
        });
      navigate("/");
    }
  }, [cartItems, navigate]);

  // subtotal calculate once
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCost =  shippingAddress === "dhaka" ? 1 : 2;
  const total = subtotal + deliveryCost;

  // submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const orderData = {
      fullName: formData.get("fullName"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      district: shippingAddress,
      subDistrict: subDistrict,
      payment: formData.get("payment"),
      subtotal,
      deliveryCost,
      total,
      items: cartItems,
    };

  };

  return (
    <>
      {/* HEADER */}
      <div className="flex flex-col gap-2 p-4 justify-center items-center">
        <h1 className="text-3xl font-bold">Checkout</h1>

        <ul className="flex">
          <li>
            <Link to="/">Home</Link>
            <ChevronRightIcon className="inline mx-1" />
          </li>

          <li className="text-[#fc8934]">
            <Link to="/checkout">Checkout</Link>
          </li>
        </ul>
      </div>

      {/* FORM START */}
      <form onSubmit={handleSubmit} className="bg-[#f2f4f8] p-8">

        {/* ORDER REVIEW */}
        <section className="bg-white max-w-4xl mx-auto p-4 mt-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">
            Order review
          </h2>

          {cartItems.map((item) => (
            <CheckoutOverview
              key={item.id}
              item={item}
            />
          ))}
        </section>

        {/* SHIPPING ADDRESS */}
        <section className="bg-white max-w-4xl mx-auto p-4 mt-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">
            Shipping address
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              className="border rounded p-2 w-full col-span-2"
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="01xxxxxxxxx"
              className="border rounded p-2 w-full col-span-2"
              required
            />

            <input
              type="text"
              name="address"
              placeholder="ex: House no. / building / street / area"
              className="border rounded p-2 w-full col-span-2"
              required
            />

            <select
              className={`border rounded p-2 w-full ${
                shippingAddress === ""
                  ? "text-gray-500"
                  : "text-black"
              }`}
              value={shippingAddress}
              onChange={(e) =>
                setShippingAddress(e.target.value)
              }
              required
            >
              <option value="" disabled>
                Select District
              </option>
              <option value="dinajpur">Dinajpur</option>
              <option value="rangpur">Rangpur</option>
              <option value="dhaka">Dhaka</option>
            </select>

            <select
              className={`border rounded p-2 w-full ${
                subDistrict === ""
                  ? "text-gray-500"
                  : "text-black"
              }`}
              value={subDistrict}
              onChange={(e) =>
                setSubDistrict(e.target.value)
              }
            >
              <option value="" disabled>
                Select SubDistrict (optional)
              </option>
              <option value="parbotipur">
                Parbotipur
              </option>
              <option value="kotoali">
                Kotoali
              </option>
              <option value="mirpur">
                Mirpur
              </option>
            </select>

          </div>
        </section>

        {/* PAYMENT METHOD */}
        <section className="bg-white max-w-4xl mx-auto p-4 mt-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">
            Payment method
          </h2>

          <input
            type="radio"
            id="cash"
            name="payment"
            value="cash"
            className="mr-2"
            required
          />

          <label htmlFor="cash" className="mr-4">
            Cash on delivery
          </label>

          <input
            type="radio"
            id="card"
            name="payment"
            value="card"
            className="mr-2"
          />

          <label htmlFor="card">
            Credit/Debit card
          </label>
        </section>

        {/* TOTAL SECTION */}
        <section className="bg-white max-w-4xl mx-auto p-4 mt-6 rounded shadow">

          <div className="flex justify-between">
            <h2 className="text-lg font-semibold mb-4 text-gray-500">
              Subtotal
            </h2>
            <p className="text-lg">
              ${subtotal.toFixed(2)}
            </p>
          </div>

          <div className="flex justify-between">
            <h2 className="text-lg font-semibold mb-4 text-gray-500">
              Delivery cost
            </h2>
            <p className="text-lg">
              ${deliveryCost.toFixed(2)}
            </p>
          </div>

          <div className="flex justify-between">
            <h2 className="text-lg font-semibold">
              Total
            </h2>
            <p className="text-lg font-semibold">
              ${total.toFixed(2)}
            </p>
          </div>

        </section>

        {/* PLACE ORDER */}
        <section className="max-w-4xl mx-auto p-4 mt-6 rounded">

          <input
            type="checkbox"
            id="terms"
            required
            className="mr-2 accent-[#fc8934] cursor-pointer"
          />

          <label
            htmlFor="terms"
            className="cursor-pointer select-none"
          >
            I have read and agree to the Terms and Conditions,
            Privacy Policy & Refund and Return Policy.
          </label>

          <button
            type="submit"
            className="bg-[#fc8934] text-white mt-4 w-full py-3 hover:bg-orange-500 rounded transition duration-300 text-md font-semibold"
          >
            PLACE ORDER
          </button>

        </section>

      </form>
    </>
  );
}

export default Checkout;