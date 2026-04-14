const brands = [
  {
    src: "/public/assets/images/varsace-logo.svg",
    alt: "Versace",
  },
  {
    src: "/public/assets/images/zara-logo.svg",
    alt: "Zara",
  },
  {
    src: "/public/assets/images/gucci-logo.svg",
    alt: "Gucci",
  },
  {
    src: "/public/assets/images/prada-logo.svg",
    alt: "Prada",
  },
  {
    src: "/public/assets/images/calvin-logo.svg",
    alt: "Calvin Klein",
  },
];

const HeroSection = ({ onShopNowClick }) => {
  return (
    <>
      <section className="w-full bg-[#F2F0F1] relative z-10">
        <div className="max-w-[1240px] mx-auto px-2 md:px-4 pt-5 lg:pt-5 grid lg:grid-cols-2 gap-6 sm:gap-10">
          <div className="flex flex-col justify-center">
            <h1 className="font-integral text-3xl font-extrabold sm:text-5xl lg:text-6xl leading-none">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            <p className="text-gray-600 mt-3 sm:mt-4 max-w-md text-sm font-satoshi">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense
              of style.
            </p>

            <button
              className="w-full bg-black text-white px-12 py-2 rounded-full sm:w-fit mt-4 sm:mt-6 text-base cursor-pointer"
              onClick={onShopNowClick}
            >
              Shop Now
            </button>

            {/* Stats */}
            <div className="flex justify-center md:justify-start flex-wrap gap-3 mt-4 sm:mt-9 gap-y-6 lg:gap-x-7 text-center lg:text-left mb-9">
              {/* Stat 1 */}
              <div className="">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                  200+
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  International Brands
                </p>
              </div>
              <div className="md:border-r border-black/10"></div>

              {/* Stat 2 */}
              <div className="border-black/10">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                  2,000+
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm lg:text-xs mt-1">
                  High-Quality Products
                </p>
              </div>
              <div className="md:border-r border-black/10"></div>

              {/* Stat 3 */}
              <div className="">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">
                  30,000+
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  Happy Customers
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE  */}
          <div className="relative flex justify-center lg:justify-end overflow-hidden">
            <img
              src="/public/assets/images/hero.png"
              alt="Hero"
              className="w-full max-w-[520px] lg:max-w-none"
            />
            <img
              src="/public/assets/images/star.svg"
              alt=""
              className="absolute bottom-65 left-0 w-9 sm:w-12"
            />
            <img
              src="/public/assets/images/star.svg"
              alt=""
              className="absolute top-8 right-0 w-18 sm:w-22"
            />
          </div>
        </div>
      </section>
      <div className="py-6 bg-black  relative z-20 bg-black">
        <div
          className="
      max-w-[1240px]
      mx-auto
      px-3 md:px-4
      grid
      grid-cols-2
      sm:grid-cols-3
      lg:grid-cols-5
      gap-y-6
      gap-x-6
      items-center
      justify-items-center
    "
        >
          {brands.map((brand) => (
            <img
              key={brand.alt}
              src={brand.src}
              alt={brand.alt}
              className="h-5 sm:h-7 lg:h-8 object-contain"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default HeroSection;
