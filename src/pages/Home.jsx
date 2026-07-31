import { useContext, useEffect } from "react";
import { MyContext } from "../components/store.jsx";
import Banner from "../components/Banner.jsx";
import { VirtuosoGrid } from "react-virtuoso";

const Home = () => {
  const store = useContext(MyContext);
  const { products, loading, fetchData, addCart} = store;

  useEffect(() => {
    fetchData();
  }, []);


  return (
    <>
      <Banner />
      <div className="px-5">
        <div className="bg-white">
          <h1 className="text-center mt-30 mb-5">All Products</h1>
          <hr />
        </div>
        {loading ? (
          <div className="col-span-5 text-center">Loading...</div>
        ) : (
          <VirtuosoGrid
            useWindowScroll
            data={products}
            listClassName="grid grid-cols-5 gap-3 max-[1200px]:grid-cols-3"
            itemContent={(index, product) => <ProductCard product={product} 
            addCart={addCart}
            />}
            computeItemKey={(index, product) => product.id}
          />
        )}
      </div>
    </>
  );
};

export const ProductCard = ({ product, addCart }) => {
  return (
    <div className="border-[#dedede] border p-2 flex flex-col text-center relative group h-full mt-2">
      <img
        className="aspect-square object-contain p-2 group-hover:scale-95 transition-transform duration-300"
        src={product.image}
        alt={product.title}
      />
      <h2 className="text-2xl line-clamp-2 group-hover:text-[#fc8934] mt-10 cursor-default">
        {product.title}
      </h2>
      <p className="text-xl mb-20 mt-5 cursor-default">
        Tk {product.price * 50}
      </p>
      <button className="bg-[#fc8934] text-white w-40 absolute bottom-2 left-1/2 transform -translate-x-1/2 hover:bg-orange-500 transition-colors duration-300"
      onClick={()=>addCart(product)}
      >
        Quik Add
      </button>
    </div>
  );
};

export default Home;
