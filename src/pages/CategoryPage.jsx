import { useState } from "react";
import Filters from "../components/Filters";
import productsData from "/public/products.json";
import { useLocation } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
import Pagination from "../components/Pagination";
import ProductSection from "../components/ProductSection";
import BreadCrumb from "../components/BreadCrumb";

const CategoryPage = () => {
  const { filters, products } = productsData;
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";

  const initialFilters = {
    category: "",
    color: "",
    size: "",
    style: "",
    minPrice: filters.priceRange.min,
    maxPrice: filters.priceRange.max,
  };

  const [selected, setSelected] = useState(initialFilters);
  const [tempSelected, setTempSelected] = useState(initialFilters);

  // Mobile filter
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 8;

  // Sort (desktop only)
  const [sortOpen, setSortOpen] = useState(false);
  const [sortOption, setSortOption] = useState("popular");

  const applyFilterTemp = (f) => {
    setTempSelected({ ...tempSelected, ...f });
  };

  const applyFinalFilters = () => {
    setSelected(tempSelected);
    setCurrentPage(1);
    setSortOption("popular");
  };

  const clearFilters = () => {
    setSelected(initialFilters);
    setTempSelected(initialFilters);
    setCurrentPage(1);
    setSortOption("popular");
  };

  // FILTER LOGIC
  const filteredProducts = products?.filter((p) => {
    const c1 = selected.category ? p.category === selected.category : true;
    const c2 = selected.color ? p.color.includes(selected.color) : true;
    const c3 = selected.size ? p.size.includes(selected.size) : true;
    const c4 = selected.style ? p.style === selected.style : true;
    const c5 = p.price >= selected.minPrice && p.price <= selected.maxPrice;
    const c6 = searchQuery
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return c1 && c2 && c3 && c4 && c5 && c6;
  });

  // SORT LOGIC (desktop)
  const sortedProducts = [...filteredProducts]?.sort((a, b) => {
    if (sortOption === "priceLowHigh") return a.price - b.price;
    if (sortOption === "priceHighLow") return b.price - a.price;
    if (sortOption === "rateLowHigh") return a.rating - b.rating;
    if (sortOption === "rateHighLow") return b.rating - a.rating;
    return 0;
  });

  // PAGINATION
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const paginatedProducts = sortedProducts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  return (
    <div className="max-w-[1240px] mx-auto pt-4 pb-10 px-2 md:px-4">
      {/* Breadcrumb */}
      <BreadCrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Category", path: "" },
        ]}
      />

      <div className="flex gap-6">
        {/* DESKTOP FILTER */}
        <div className="hidden lg:block w-64 sticky top-24 h-max">
          <Filters
            filters={filters}
            selected={tempSelected}
            applyFilter={applyFilterTemp}
            clearFilters={clearFilters}
            applyFinalFilters={applyFinalFilters}
            showHeader={true}
            variant="desktop"
          />
        </div>

        {/* PRODUCT SECTION */}
        <div className="flex-1">
          <div className="mb-4 space-y-2">
            {/* MOBILE HEADER */}
            <div className="flex items-center justify-between lg:hidden">
              <div className="flex items-center">
                <h2 className="text-lg font-bold">Category</h2>
                <p className="text-sm text-gray-500 ml-3">
                  Showing {indexOfFirst + 1}-
                  {indexOfLast > sortedProducts.length
                    ? sortedProducts.length
                    : indexOfLast}{" "}
                  of {sortedProducts.length} Products
                </p>
              </div>

              {/* FILTER ICON ONLY */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="w-8 h-8 border border-black/10 rounded-full flex items-center justify-center"
              >
                <img
                  src="/assets/images/filter.svg"
                  alt="filter"
                  className="w-4 h-4"
                />
              </button>
            </div>

            {/* DESKTOP HEADER */}
            <div className="hidden lg:flex items-center justify-between">
              <h2 className="text-2xl font-bold">Category</h2>

              <div className="flex items-center gap-4 relative">
                <span className="text-medium text-gray-600">
                  Showing {indexOfFirst + 1}-
                  {indexOfLast > sortedProducts.length
                    ? sortedProducts.length
                    : indexOfLast}{" "}
                  of {sortedProducts.length}
                </span>

                {/* SORT */}
                <div
                  className="flex items-center gap-1 cursor-pointer"
                  onClick={() => setSortOpen(!sortOpen)}
                >
                  <span className="text-medium text-gray-600">Sort by:</span>
                  <span className="font-semibold text-black capitalize">
                    {sortOption === "popular"
                      ? "Most Popular"
                      : sortOption === "priceLowHigh"
                      ? "Price: Low to High"
                      : sortOption === "priceHighLow"
                      ? "Price: High to Low"
                      : sortOption === "rateLowHigh"
                      ? "Rate: Low to High"
                      : "Rate: High to Low"}
                  </span>
                  <FiChevronDown
                    className={`transition-transform ${
                      sortOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>

                {/* SORT MENU */}
                {sortOpen && (
                  <div className="absolute right-0 top-full border border-gray-200 mt-2 bg-white rounded-xl shadow-md w-48 z-20 overflow-hidden">
                    {[
                      { key: "popular", label: "Most Popular" },
                      { key: "priceLowHigh", label: "Price: Low to High" },
                      { key: "priceHighLow", label: "Price: High to Low" },
                      { key: "rateLowHigh", label: "Rate: Low to High" },
                      { key: "rateHighLow", label: "Rate: High to Low" },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                        onClick={() => {
                          setSortOption(item.key);
                          setSortOpen(false);
                        }}
                      >
                        {item.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PRODUCTS */}
          <ProductSection
            title=""
            paddingTop="pt-0"
            paddingBottom="pb-0"
            paddingX="px-0"
            showButton={false}
            products={paginatedProducts}
          />

          {/* PAGINATION */}
          <Pagination
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        </div>
      </div>

      {/* MOBILE FILTER BOTTOM */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileFilterOpen(false)}
          />

          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto animate-slideUp">
            <Filters
              filters={filters}
              selected={tempSelected}
              applyFilter={applyFilterTemp}
              clearFilters={clearFilters}
              showHeader={true}
              variant="mobile"
              onClose={() => setMobileFilterOpen(false)}
              applyFinalFilters={() => {
                applyFinalFilters();
                setMobileFilterOpen(false);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
