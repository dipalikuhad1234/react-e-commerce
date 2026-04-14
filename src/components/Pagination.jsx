import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ currentPage, setCurrentPage, totalPages }) => {
  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const getPageNumbers = () => {
    const pages = [];

    for (let i = 1; i <= totalPages; i++) {
      if (i <= 2 || i > totalPages - 1 || Math.abs(i - currentPage) <= 1) {
        pages.push(i);
      } else if (!pages.includes("...")) {
        pages.push("...");
      }
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-between mt-5 sm:mt-10 w-full">
      <button
        onClick={goPrev}
        className="flex items-center gap-2 px-2 sm:px-4 py-2 rounded-lg text-sm border border-gray-300 disabled:opacity-40"
        disabled={currentPage < totalPages}
      >
        <FiChevronLeft />
        Previous
      </button>

      <div className="flex items-center gap-2">
        {getPageNumbers().map((item, index) =>
          item === "..." ? (
            <span key={index} className="px-2 text-gray-500">
              ...
            </span>
          ) : (
            <button
              key={index}
              onClick={() => setCurrentPage(item)}
              className={`w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg text-sm 
              ${
                currentPage === item
                  ? "bg-black text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        onClick={goNext}
        className="flex items-center gap-2 px-2 sm:px-4 py-2 rounded-lg text-sm border border-gray-300 disabled:opacity-40"
        disabled={currentPage === totalPages}
      >
        Next
        <FiChevronRight />
      </button>
    </div>
  );
};

export default Pagination;
