import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

import productsData from "/public/products.json";
import { FaStar } from "react-icons/fa";
import RatingReviews from "../components/RatingReviews";
import ProductSection from "../components/ProductSection";
import BreadCrumb from "../components/BreadCrumb";
import { IoIosCheckmark } from "react-icons/io";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const allProducts = productsData.products;
  const product = allProducts.find((item) => item.id === Number(id));

  const [mainImg, setMainImg] = useState(product?.img);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const productColors = Array.isArray(product.color)
    ? product.color
    : [product.color];

  const productSizes = product.size || [];

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (product?.img) setMainImg(product.img);
    setQuantity(1);
  }, [product?.id]);

  if (!product) return <h2>Product Not Found</h2>;

  const relatedProducts = allProducts
    .filter((p) => product.relatedIds.includes(p.id))
    .slice(0, 4);
  const handleAddToCart = () => {
    if (!selectedColor || !selectedSize) {
      alert("Please select color & size");
      return;
    }

    dispatch(
      addToCart({
        product: {
          ...product,
          color: selectedColor,
          size: selectedSize,
        },
        quantity,
      })
    );

    navigate("/cart");
  };

  const handleQuantityChange = (delta) => {
    setQuantity((prev) => Math.max(prev + delta, 1));
  };

  return (
    <div key={product.id}>
      <div className="max-w-[1240px] mx-auto px-2 md:px-4 pt-4 pb-0 sm:pb-10">
        <BreadCrumb
          items={[
            { label: "Home", path: "/" },
            { label: "Shop", path: "/" },
            { label: product.name, path: "" },
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-5 lg:gap-8">
          {/* Product Images */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full lg:w-1/2">
            <div
              className="flex sm:flex-col gap-3 sm:gap-4 
order-2 sm:order-1 overflow-x-auto sm:overflow-visible"
            >
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  className={`bg-[#F0EEED] w-16 h-20 sm:w-20 sm:h-24 lg:w-24 lg:h-30
rounded-lg cursor-pointer border p-2 sm:p-3
                  ${mainImg === img ? "border-black" : "border-gray-300"}`}
                  onClick={() => setMainImg(img)}
                />
              ))}
            </div>

            <div
              className="flex-1 rounded-2xl shadow 
flex items-center justify-center bg-[#F0EEED] 
w-full h-[260px] sm:h-[360px] lg:h-[450px] 
p-4 order-1 sm:order-2"
            >
              <img src={mainImg} alt={product.name} />
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 space-y-4 sm:space-y-5">
            <h1 className="text-xl sm:text-3xl font-bold mb-2">
              {product.name}
            </h1>

            {/* Rating */}
            <p className="flex items-center text-lg mb-2">
              {Array(product.star)
                .fill(0)
                .map((_, i) => (
                  <FaStar key={i} className="text-yellow-500 text-xl mr-1" />
                ))}
              <span className="ml-2">{product.rating} / 5</span>
            </p>

            {/* Price */}
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                ${product.price}
              </span>
              {product.original && (
                <span className="line-through text-gray-500 text-2xl sm:text-3xl lg:text-4xl">
                  ${product.original}
                </span>
              )}
              {product.discount && (
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full text-sm">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-[#00000099] leading-normal border-b border-[#0000001A] pb-4 mb-3">
              {product.description}
            </p>

            {/* Colors */}
            <div className="border-b border-[#0000001A] pb-4 mb-3">
              <h3 className="font-semibold mb-2 text-[#00000099]">
                Select Colors
              </h3>

              <div className="flex gap-3">
                {productColors.map((clr, i) => {
                  const isSelected = selectedColor === clr;

                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(isSelected ? null : clr)}
                      style={{ backgroundColor: clr }}
                      className="relative w-8 h-8 rounded-full border border-[#0000001A]
                     flex items-center justify-center"
                    >
                      {isSelected && (
                        <IoIosCheckmark className="text-white text-2xl" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes */}
            <div className="border-b border-[#0000001A] pb-4">
              <h3 className="font-semibold mb-2 text-[#00000099]">
                Choose Size
              </h3>
              <div className="flex gap-3 flex-wrap">
                {productSizes.map((sz, i) => {
                  const isSelected = selectedSize === sz;

                  return (
                    <button
                      key={i}
                      onClick={() => setSelectedSize(isSelected ? null : sz)}
                      className={`px-6 py-2 rounded-full transition
        ${
          isSelected
            ? "bg-black text-white"
            : "bg-[#F0F0F0] text-[#00000099] hover:bg-black hover:text-white"
        }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 mt-5">
              {/* Quantity */}
              <div
                className="bg-[#F0F0F0] flex items-center justify-between 
  rounded-full px-4 h-11 w-[110px]"
              >
                <button
                  className="text-xl font-medium"
                  onClick={() => handleQuantityChange(-1)}
                >
                  –
                </button>

                <span className="text-sm font-semibold">{quantity}</span>

                <button
                  className="text-xl font-medium"
                  onClick={() => handleQuantityChange(1)}
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className="bg-black text-white h-11 px-6 
    rounded-full flex-1 text-sm font-semibold"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div>
        <RatingReviews />
        <ProductSection
          title="YOU MIGHT ALSO LIKE"
          products={relatedProducts}
          paddingTop="pt-6"
          paddingBottom="pb-15"
          showButton={true}
          addToCart={() => dispatch(addToCart({ product, quantity: 1 }))}
        />
      </div>
    </div>
  );
}
