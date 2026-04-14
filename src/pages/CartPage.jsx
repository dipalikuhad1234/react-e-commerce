import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import { FaTrash } from "react-icons/fa";
import { GoTag } from "react-icons/go";
import { LuArrowRight } from "react-icons/lu";
import BreadCrumb from "../components/BreadCrumb";
import { applyCoupon, setCouponError } from "../redux/couponSlice";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../redux/orderSlice";
import { clearCart } from "../redux/cartSlice";
import { clearCoupon } from "../redux/couponSlice";

const CartPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isCartEmpty = cartItems.length === 0;

  /*COUPON STATES*/
  const [couponCode, setCouponCode] = useState("");
  const { discountPercent, error } = useSelector((state) => state.coupon);

  /* PRICE CALCULATIONS*/
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = 15;
  const couponDiscountAmount = (subtotal * discountPercent) / 100;
  const total = subtotal - couponDiscountAmount + deliveryFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    // Store the order
    const order = {
      items: cartItems,
      subtotal,
      discountPercent,
      discountAmount: couponDiscountAmount,
      deliveryFee,
      total,
    };

    dispatch(placeOrder(order));
    dispatch(clearCart());
    dispatch(clearCoupon());
    console.log(order);
    navigate("/thank-you");
  };

  /*QUANTITY HANDLER */
  const getQuantity = (productId) => {
    const item = cartItems.find((i) => i.product.id === productId);
    return item ? item.quantity : 0;
  };

  const handleQuantityChange = (product, qty) => {
    if (qty < 1) return;
    dispatch(addToCart({ product, quantity: qty - getQuantity(product.id) }));
  };

  /* APPLY COUPON */
  const handleApplyCoupon = () => {
    if (!couponCode.trim()) {
      dispatch(setCouponError("Enter the promo code"));
      return;
    }

    let discount = 0;

    switch (couponCode.toUpperCase()) {
      case "AB1":
        discount = 10;
        break;

      case "AB2":
        if (subtotal > 1000) {
          discount = 20;
        } else {
          dispatch(setCouponError("Subtotal must be above $1000 for AB2"));
          return;
        }
        break;

      default:
        dispatch(setCouponError("Invalid promo code"));
        return;
    }

    // ✅ VALID COUPON
    dispatch(
      applyCoupon({
        code: couponCode,
        discountPercent: discount,
      })
    );

    setCouponCode("");
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 pt-4 pb-9">
      <BreadCrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Cart", path: "" },
        ]}
      />

      <h1 className="text-xl sm:text-3xl font-extrabold mb-4 sm:mb-6">
        YOUR CART
      </h1>

      {/* EMPTY CART*/}
      {isCartEmpty && (
        <div className="flex justify-center py-16">
          <div className="w-full max-w-md bg-white border border-black/10 rounded-2xl p-8 text-center">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Your cart is empty
            </h2>
            <p className="text-sm sm:text-base text-gray-500">
              Looks like you haven’t added anything yet.
            </p>
          </div>
        </div>
      )}

      {!isCartEmpty && (
        <div className="flex flex-col lg:flex-row gap-5 items-start">
          {/*CART ITEMS */}
          <div className="w-full md:flex-1 bg-white border border-black/10 rounded-2xl p-3 sm:p-4 space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 sm:gap-6 border-b border-black/10 pb-3 sm:pb-6 last:border-b-0 mb-3 sm:mb-6 last:mb-0 last:pb-0"
              >
                <img
                  src={item.product.img}
                  alt={item.product.name}
                  className="w-20 h-20 sm:w-30 sm:h-30 object-cover rounded-xl bg-[#F0EEED] p-2"
                />

                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="font-semibold text-sm sm:text-lg">
                        {item.product.name}
                      </h2>
                      <p className="text-xs sm:text-sm">
                        <span className="text-black">Size: </span>
                        <span className="text-gray-500">
                          {item.product.size}
                        </span>
                      </p>
                      <p className="text-xs sm:text-sm">
                        <span className="text-black">Color: </span>
                        <span className="text-gray-500">
                          {item.product.color}
                        </span>
                      </p>
                    </div>

                    <button
                      className="text-red-500 mt-1"
                      onClick={() => dispatch(removeFromCart(item.product.id))}
                    >
                      <FaTrash className="text-sm sm:text-lg" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <h2 className="font-semibold text-xl sm:text-4xl">
                      ${item.product.price}
                    </h2>

                    <div className="bg-[#F0F0F0] flex items-center gap-4 sm:gap-6 rounded-full px-4 sm:px-6 py-0.5 sm:py-1">
                      <button
                        className="text-lg sm:text-3xl font-semibold"
                        onClick={() =>
                          handleQuantityChange(item.product, item.quantity - 1)
                        }
                      >
                        −
                      </button>

                      <span className="font-medium">{item.quantity}</span>

                      <button
                        className="text-lg sm:text-3xl font-semibold"
                        onClick={() =>
                          handleQuantityChange(item.product, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ORDER SUMMARY */}
          <div className="w-full lg:w-[360px] bg-white border border-black/10 rounded-2xl p-3 sm:p-4 lg:sticky lg:top-[81px]">
            <h2 className="text-xl font-semibold mb-3 sm:mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-600 mb-2">
              <span>Subtotal</span>
              <span className="text-black font-medium">${subtotal}</span>
            </div>

            {couponDiscountAmount > 0 && (
              <div className="flex justify-between text-gray-600 mb-2">
                <span>Discount ({discountPercent}%)</span>
                <span className="text-red-500 font-medium">
                  - ${couponDiscountAmount}
                </span>
              </div>
            )}

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Delivery Fee</span>
              <span className="text-black font-medium">${deliveryFee}</span>
            </div>

            <div className="border-t border-[rgba(0,0,0,0.1)] mb-4" />

            <div className="flex justify-between items-center mb-5">
              <span className="text-lg font-medium">Total</span>
              <span className="text-xl font-bold">${total}</span>
            </div>

            {/* PROMO CODE */}
            <div
              className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 ${
                error ? "mb-3" : "mb-5"
              }`}
            >
              <div className="flex-1 flex items-center bg-[#F5F5F5] rounded-full px-4 py-2 gap-2">
                <GoTag className="text-[rgba(0,0,0,0.4)] text-base" />
                <input
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Add promo code"
                  className="bg-transparent outline-none flex-1 text-xs sm:text-sm"
                />
              </div>

              <button
                onClick={handleApplyCoupon}
                className="bg-black text-white px-5 py-2 rounded-full text-xs sm:text-sm"
              >
                Apply
              </button>
            </div>

            {error && (
              <p className="text-red-500 text-xs sm:text-sm mb-4">{error}</p>
            )}

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white py-3 rounded-full text-sm sm:text-base flex items-center justify-center gap-2"
            >
              Go to Checkout <LuArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
