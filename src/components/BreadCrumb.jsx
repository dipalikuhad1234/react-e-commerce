import { Link } from "react-router-dom";

const BreadCrumb = ({ items = [] }) => {
  return (
    <p className="text-gray-500 mb-3 sm:mb-6 text-sm sm:text-base">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={index}>
            {isLast ? (
              <span className="text-black font-semibold">{item.label}</span>
            ) : (
              <Link to={item.path} className="hover:underline">
                {item.label}
              </Link>
            )}
            {!isLast && " › "}
          </span>
        );
      })}
    </p>
  );
};

export default BreadCrumb;
