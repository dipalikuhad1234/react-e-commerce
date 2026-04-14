import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div>
      <Link to={`/product/${product.id}`}>
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-60 sm:h-64 rounded-xl mb-4 bg-[#F0EEED] p-2"
        />
      </Link>

      <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-1">
        {product.name}
      </h3>

      <div className="flex items-center text-xs sm:text-sm">
        <FaStar className="mr-1 text-yellow-500" />
        <span>{product.rating}</span>
      </div>

      <div className="text-gray-700 mt-1 flex items-center">
        <span className="font-bold text-lg sm:text-2xl">${product.price}</span>
        {product.original && (
          <>
            <span className="line-through ml-2 text-gray-500 text-lg sm:text-2xl">
              ${product.original}
            </span>

            <span
              className="ml-2 bg-[rgba(255,51,51,0.1)] text-[rgba(255,51,51,1)]
  px-2 py-[2px] rounded-xl text-[12px] sm:text-[13px]"
            >
              -{product.discount}%
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
