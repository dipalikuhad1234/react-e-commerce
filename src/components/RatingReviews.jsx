import { useState } from "react";
import reviews from "/public/reviews.json";
import { FaStar, FaCheckCircle } from "react-icons/fa";

const RatingReviews = () => {
  const [activeTab, setActiveTab] = useState("reviews");

  return (
    <div className="max-w-[1240px] mx-auto px-2 md:px-4 pt-10 pb-0 sm:pb-10">
      <div className="flex items-center justify-between gap-0 border-b border-gray-300 mb-4 sm:mb-5 overflow-x-auto">
        {["details", "reviews", "faqs"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap pb-3 px-4 sm:px-8 lg:px-12 text-sm sm:text-base lg:text-lg font-medium transition relative ${
              activeTab === tab ? "text-black" : "text-gray-500"
            }`}
          >
            {tab === "details" && "Product Details"}
            {tab === "reviews" && "Rating & Reviews"}
            {tab === "faqs" && "FAQs"}

            {activeTab === tab && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      {activeTab === "details" && (
        <div className="text-gray-600 text-lg">
          <p>
            Here you can add product specifications, materials, care
            instructions, etc.
          </p>
        </div>
      )}

      {activeTab === "faqs" && (
        <div className="text-gray-600 text-lg space-y-4">
          <p>Q: Is this product returnable?</p>
          <p>A: Yes, 7-day easy return is available.</p>

          <p>Q: Is COD available?</p>
          <p>A: Yes, Cash on Delivery is available.</p>
        </div>
      )}
      {activeTab === "reviews" && (
        <>
          <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
            <h2 className="text-base sm:text-xl lg:text-2xl font-bold whitespace-nowrap">
              All Reviews{" "}
              <span className="text-gray-500 text-sm">({reviews.length})</span>
            </h2>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#F0F0F0]
flex items-center justify-center"
              >
                <img
                  src="/public/assets/images/filter-icon.svg"
                  alt="filter"
                  className="w-4 h-4 sm:w-5 sm:h-5"
                />
              </button>

              <select className="hidden sm:block h-10 px-3 rounded-full bg-[#F0F0F0] text-sm">
                <option>Latest</option>
                <option>Oldest</option>
                <option>Highest Rating</option>
                <option>Lowest Rating</option>
              </select>

              <button className="bg-black text-white h-10 px-4 rounded-full text-sm">
                Write a Review
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {reviews.map((item) => (
              <div
                key={item.id}
                className="border border-[rgba(0,0,0,0.1)] rounded-2xl p-4 sm:p-6 bg-white"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(Math.floor(item.rating))].map((_, i) => (
                        <FaStar key={i} className="text-yellow-500 text-lg" />
                      ))}

                      {item.rating % 1 !== 0 && (
                        <FaStar className="text-yellow-400 opacity-70 text-lg" />
                      )}
                    </div>

                    <div className="flex items-center">
                      <h3 className="font-semibold text-medium sm:text-lg">
                        {item.name}
                      </h3>
                      {item.verified && (
                        <FaCheckCircle className="text-green-500 text-md ml-2" />
                      )}
                    </div>
                  </div>

                  <img
                    src="/public/assets/images/dots.svg"
                    alt="dots"
                    className="cursor-pointer"
                  />
                </div>

                <p className="text-sm sm:text-base text-[rgba(0,0,0,0.7)] leading-relaxed mb-4">
                  "{item.review}"
                </p>

                <p className="text-sm text-[rgba(0,0,0,0.5)]">
                  Posted on {item.date}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-5 sm:mt-8">
            <button
              className="border border-[rgba(0,0,0,0.1)] px-6 sm:px-8 py-2.5 sm:py-3 text-sm
 rounded-full hover:bg-black hover:text-white text-sm"
            >
              Load More Reviews
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default RatingReviews;
