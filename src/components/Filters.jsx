import { useState } from "react";
import { FaChevronRight, FaChevronDown } from "react-icons/fa6";
import { IoCheckmarkOutline } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";

const Filters = ({
  filters,
  selected,
  applyFilter,
  clearFilters,
  applyFinalFilters,
  showHeader = false,
  variant = "desktop",
  onClose,
}) => {
  const [openSection, setOpenSection] = useState({
    category: true,
    price: true,
    colors: true,
    size: true,
    style: true,
  });

  const toggleSection = (key) => {
    setOpenSection((prev) => ({ ...prev, [key]: !prev[key] }));
  };
  //  Category function
  const renderCategory = () =>
    filters?.category?.map((c) => (
      <div
        key={c}
        className="flex items-center justify-between py-2 cursor-pointer rounded-lg"
        onClick={() => applyFilter({ category: c })}
      >
        <span
          className={`text-sm ${
            selected.category === c ? "font-medium text-black" : "text-gray-600"
          }`}
        >
          {c}
        </span>
        <FaChevronRight className="w-3.5 h-3.5 text-gray-400" />
      </div>
    ));

  //  Colors function
  const renderColors = () =>
    filters?.colors?.map((clr) => (
      <div
        key={clr}
        onClick={() => applyFilter({ color: clr })}
        className="w-7 h-7 rounded-full cursor-pointer border border-black/10 flex items-center justify-center"
        style={{ backgroundColor: clr }}
      >
        {selected.color === clr && (
          <IoCheckmarkOutline
            className={`text-medium font-extrabold ${
              clr.toLowerCase() === "#ffffff" ? "text-black" : "text-white"
            }`}
          />
        )}
      </div>
    ));

  //  Sizes function
  const renderSizes = () =>
    filters?.sizes?.map((s) => (
      <button
        key={s}
        onClick={() => applyFilter({ size: s })}
        className={`px-3 py-1 rounded-full cursor-pointer text-sm ${
          selected.size === s
            ? "bg-black text-white"
            : "bg-gray-100 text-gray-700"
        }`}
      >
        {s}
      </button>
    ));

  //Dress Style function
  const renderDressStyle = () =>
    filters?.dressStyle?.map((st) => (
      <div
        key={st}
        onClick={() => applyFilter({ style: st })}
        className="flex items-center justify-between py-2 cursor-pointer"
      >
        <span
          className={`text-sm ${
            selected.style === st ? "font-medium text-black" : "text-gray-600"
          }`}
        >
          {st}
        </span>

        <FaChevronRight className="w-3.5 h-3.5 text-gray-400" />
      </div>
    ));

  return (
    <div className="bg-white h-fit p-4 lg:w-64 lg:rounded-2xl lg:border lg:border-black/10">
      {showHeader && (
        <div className="flex items-center justify-between mb-3 border-b border-black/10 pb-3">
          <div className="flex items-center gap-2">
            {variant === "mobile" && (
              <img
                src="/assets/images/filter.svg"
                alt="clear filters"
                onClick={clearFilters}
                className="w-5 h-5 cursor-pointer"
              />
            )}

            <h3 className="text-lg font-semibold">Filters</h3>
          </div>
          {variant === "mobile" && (
            <button onClick={onClose} className="text-xl leading-none">
              <RxCross2 />
            </button>
          )}
          {variant === "desktop" && (
            <img
              src="/assets/images/filter.svg"
              alt="clear filters"
              onClick={clearFilters}
              className="w-5 h-5 cursor-pointer"
            />
          )}
        </div>
      )}

      {/* Category */}
      <div className="pb-4 border-b border-black/10">{renderCategory()}</div>

      {/* PRICE*/}
      <div className="py-4 border-b border-black/10">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("price")}
        >
          <h4 className="font-medium">Price</h4>
          <FaChevronDown
            className={`w-3.5 h-3.5 transition-transform text-black ${
              openSection.price ? "rotate-180" : ""
            }`}
          />
        </div>

        {openSection.price && (
          <div className="mt-3">
            <input
              type="range"
              min={filters.priceRange.min}
              max={filters.priceRange.max}
              value={selected.maxPrice}
              onChange={(e) =>
                applyFilter({ maxPrice: Number(e.target.value) })
              }
              className="w-full accent-black cursor-pointer"
            />

            <div className="flex justify-between text-sm mt-2">
              <span>${filters.priceRange.min}</span>
              <span>${selected.maxPrice}</span>
            </div>
          </div>
        )}
      </div>

      {/* COLORS*/}
      <div className="py-4 border-b border-black/10">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("colors")}
        >
          <h4 className="font-medium">Colors</h4>
          <FaChevronDown
            className={`w-3.5 h-3.5 transition-transform text-black ${
              openSection.colors ? "rotate-180" : ""
            }`}
          />
        </div>

        {openSection.colors && (
          <div className="flex flex-wrap gap-3 mt-3">{renderColors()}</div>
        )}
      </div>

      {/*SIZE*/}
      <div className="py-4 border-b border-black/10">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("size")}
        >
          <h4 className="font-medium">Size</h4>
          <FaChevronDown
            className={`w-3.5 h-3.5 transition-transform text-black ${
              openSection.size ? "rotate-180" : ""
            }`}
          />
        </div>

        {openSection.size && (
          <div className="flex flex-wrap gap-2 mt-3">{renderSizes()}</div>
        )}
      </div>

      {/* DRESS STYLE */}
      <div className="pt-4">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleSection("style")}
        >
          <h4 className="font-medium">Dress Style</h4>
          <FaChevronDown
            className={`w-3.5 h-3.5 transition-transform text-black ${
              openSection.style ? "rotate-180" : ""
            }`}
          />
        </div>

        {openSection.style && <div className="mt-1">{renderDressStyle()}</div>}
      </div>

      <button
        onClick={applyFinalFilters}
        className="w-full bg-black text-white py-2 rounded-full mt-4 cursor-pointer"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default Filters;
