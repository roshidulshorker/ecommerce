import { MyContext } from "./store.jsx";
import EastIcon from "@mui/icons-material/East";
import { useContext } from 'react';


function CartHeader() {
    const { setOpen } = useContext(MyContext);
  return (
       <div className="flex justify-between items-center border-b border-gray-200 px-4">
        <span>SHOPPING CART</span>

        <button
          onClick={() => setOpen(false)}
          className="flex items-center gap-2"
        >
          Close
          <EastIcon className="opacity-50 text-sm!" />
        </button>
      </div>
  )
}

export default CartHeader
