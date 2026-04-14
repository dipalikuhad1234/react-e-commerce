import {
  HiOutlineXMark,
  HiOutlineShoppingCart,
  HiOutlineUserCircle,
  HiOutlineMagnifyingGlass,
  HiOutlineChevronDown,
  HiMiniBars3,
} from "react-icons/hi2";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useSelector } from "react-redux";

const Header = ({ onShopClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.length;

  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const goToCategoryPage = () => {
    navigate("/category");
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      navigate(`/category?search=${query}`);
      setMenuOpen(false);
    }
  };

  return (
    <>
      {/*  Top Offer Bar  */}
      <header className="w-full font-satoshi">
        <div className="w-full bg-black text-white py-2">
          <div className="max-w-[1240px] mx-auto px-2 md:px-4 relative flex items-center justify-center">
            <p className="text-[12px] sm:text-[14px] text-center">
              Sign up and get 20% off to your first order.
              <span className="font-medium underline cursor-pointer">
                {" "}
                Sign Up Now
              </span>
            </p>
            <button className="absolute right-3 sm:right-4 hidden sm:block">
              <HiOutlineXMark className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Header*/}
      <div className="sticky top-0 z-40 bg-white">
        <div className="max-w-[1240px] mx-auto flex flex-wrap md:flex-nowrap items-center py-3 md:py-5 px-2 md:px-4 gap-3">
          <div className="flex items-center gap-2 order-1">
            <button className="md:hidden" onClick={() => setMenuOpen(true)}>
              <HiMiniBars3 className="w-6 h-6" />
            </button>

            <Link to="/" className="focus-visible:outline-none">
              <h1 className="font-integral font-extrabold text-2xl sm:text-3xl md:text-[32px]">
                SHOP.CO
              </h1>
            </Link>
          </div>

          {/* MENU (desktop only) */}
          <nav className="hidden md:flex gap-6 text-sm font-medium order-2 ml-8">
            <button
              className="flex items-center gap-1 cursor-pointer"
              onClick={onShopClick}
            >
              Shop <HiOutlineChevronDown className="w-4 h-4" />
            </button>
            <button className="cursor-pointer" onClick={goToCategoryPage}>
              On Sale
            </button>
            <button className="cursor-pointer" onClick={goToCategoryPage}>
              New Arrivals
            </button>
            <button className="cursor-pointer" onClick={goToCategoryPage}>
              Brands
            </button>
          </nav>

          {/* SEARCH */}
          <div className="w-full md:flex-1 order-4 md:order-3">
            <div className="flex items-center bg-gray-100 rounded-full px-4 h-10 max-w-[577px] md:mx-6">
              <HiOutlineMagnifyingGlass className="w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full bg-transparent px-3 text-sm outline-none"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
            </div>
          </div>

          {/* ICONS */}
          <div className="flex items-center gap-5 order-3 md:order-4 ml-auto">
            <button onClick={() => navigate("/cart")} className="relative">
              <HiOutlineShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            </button>
            <button>
              <HiOutlineUserCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
          <div className="bg-white w-full p-5">
            {/* Top */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-integral font-extrabold text-xl">SHOP.CO</h2>
              <button onClick={() => setMenuOpen(false)}>
                <HiOutlineXMark className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Items */}
            <ul className="space-y-4 text-base font-medium">
              <li
                className="cursor-pointer border-b border-gray-200 pb-2 text-sm"
                onClick={() => {
                  onShopClick();
                  setMenuOpen(false);
                }}
              >
                Shop
              </li>
              <li
                className="cursor-pointer border-b border-gray-200 pb-2 text-sm"
                onClick={() => {
                  goToCategoryPage();
                  setMenuOpen(false);
                }}
              >
                On Sale
              </li>
              <li
                className="cursor-pointer border-b border-gray-200 pb-2 text-sm"
                onClick={() => {
                  goToCategoryPage();
                  setMenuOpen(false);
                }}
              >
                New Arrivals
              </li>
              <li
                className="cursor-pointer text-sm"
                onClick={() => {
                  goToCategoryPage();
                  setMenuOpen(false);
                }}
              >
                Brands
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
