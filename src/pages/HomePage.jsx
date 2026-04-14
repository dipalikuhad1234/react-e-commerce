import { useRef } from "react";
import HeroSection from "../components/HeroSection";
import Testimonials from "../components/Testimonials";
import BrowseByStyle from "../components/BrowseByStyle";
import ProductSection from "../components/ProductSection";

const HomePage = ({ heroRef }) => {
  const newArrivalRef = useRef(null);

  const scrollToNewArrivals = () => {
    newArrivalRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div>
      {/* HERO SECTION */}
      <div ref={heroRef}>
        <HeroSection onShopNowClick={scrollToNewArrivals} />
      </div>

      {/* NEW ARRIVALS */}
      <div ref={newArrivalRef}>
        <ProductSection
          title="NEW ARRIVALS"
          jsonFile="/products.json"
          group="newArrivals"
          paddingX="px-2 md:px-4"
        />
      </div>

      <div class="max-w-[1240px] mx-auto pt-8 sm:pt-10 px-2 md:px-4">
        <div class="border-b border-black/10"></div>
      </div>

      <ProductSection
        title="TOP SELLING"
        jsonFile="/products.json"
        group="topSelling"
        paddingX="px-2 md:px-4"
      />

      <BrowseByStyle />
      <Testimonials />
    </div>
  );
};

export default HomePage;
