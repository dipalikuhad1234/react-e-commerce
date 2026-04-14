import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";
import BreadCrumb from "../components/BreadCrumb";

const ThankYou = () => {
  return (
    <div className="max-w-[1240px] mx-auto px-2 md:px-4 pt-4 pb-20 sm:pb-24 lg:pb-32">
      <BreadCrumb
        items={[
          { label: "Home", path: "/" },
          { label: "Thank you", path: "" },
        ]}
      />
      <div className="text-center mt-16 sm:mt-24 lg:mt-32 px-2">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold mb-6 sm:mb-8">
          Thank you
        </h1>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-black text-white px-6 sm:px-12 md:px-16 lg:px-20 py-2 sm:py-3 rounded-full text-sm sm:text-base lg:text-lg"
        >
          <FaArrowLeft /> Back to Shopping
        </Link>
      </div>
    </div>
  );
};

export default ThankYou;
