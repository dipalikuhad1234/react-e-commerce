import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

const ProductSection = ({
  title,
  jsonFile,
  group,
  paddingTop = "pt-8 sm:pt-16",
  paddingBottom = "pb-0",
  showButton = true,
  paddingX = "px-2 md:px-4",
  products: externalProducts = null,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (externalProducts) return;
    let isMounted = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(jsonFile);
        if (!res.ok) {
          throw new Error(`Failed to fetch: ${res.status}`);
        }
        const data = await res.json();
        const filtered = data.products.filter((p) => {
          if (group === "newArrivals") return p.isNewArrival;
          if (group === "topSelling") return p.isTopSelling;
          return true;
        });

        if (isMounted) {
          setProducts(filtered);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [jsonFile, group, externalProducts]);

  const finalProducts = externalProducts || products;

  return (
    <section
      className={`max-w-[1240px] mx-auto ${paddingX} ${paddingTop} ${paddingBottom}`}
    >
      {title && (
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-extrabold mb-5 sm:mb-9">
          {title}
        </h2>
      )}

      {/* Loading */}
      {loading && (
        <p className="text-center text-gray-500">Loading products...</p>
      )}

      {/* Error */}
      {error && <p className="text-center text-red-500">{error}</p>}

      {/* Products */}
      {!loading &&
        !error &&
        (finalProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h3 className="text-xl font-semibold mb-2">Product Not Found</h3>
            <p className="text-gray-500">
              Try adjusting filters or search keywords
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {finalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ))}

      {showButton && !externalProducts && !loading && !error && (
        <div className="text-center mt-6 sm:mt-8">
          <Link to="/category">
            <button className="border border-black/20 text-black px-15 py-2 rounded-full text-sm hover:bg-black hover:text-white transition cursor-pointer">
              View All
            </button>
          </Link>
        </div>
      )}
    </section>
  );
};

export default ProductSection;
