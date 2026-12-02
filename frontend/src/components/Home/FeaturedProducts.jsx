
import { Link } from "react-router-dom";
import { ArrowRight, Star, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

// TIP: Receive all products from App.jsx
const FeaturedProducts = ({ products = [] }) => {
  // Show only featured products
  const featuredProducts = products
    .filter((product) => product.is_featured)
    .slice(0, 4);

  const { addToCart } = useCart(); // TIP: Get addToCart from CartContext
  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-10">
        <div>
          <span className="text-blue-600 text-sm font-semibold uppercase tracking-widest">
            Our Selection
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-3">
            Handpicked products just for you.
          </p>
        </div>

        <Link
          to="/products"
          className="hidden sm:flex items-center gap-2 text-sm font-semibold hover:text-blue-600 transition-colors"
        >
          View All
          <ArrowRight size={18} />
        </Link>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map((product) => {
          const discountedPrice =
            Number(product.price) -
            (Number(product.price) * Number(product.discount || 0)) / 100;

          return (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* TIP: Link product image to its details page */}
              <Link to={`/products/${product.id}`}>
                <div className="relative h-64 overflow-hidden bg-gray-100 cursor-pointer">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Featured
                  </span>

                  {product.discount > 0 && (
                    <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      {product.discount}% OFF
                    </span>
                  )}
                </div>
              </Link>

              {/* Product Information */}
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-2">
                  {product.category_name || product.category}
                </p>

                {/* TIP: Link product title to its details page */}
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-base font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                </Link>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star size={15} fill="currentColor" />
                    <span className="text-sm font-medium text-gray-700">
                      {product.rate}
                    </span>
                  </div>
                </div>

                {/* Price and Add to Cart */}
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-lg font-bold text-gray-900">
                      ${discountedPrice.toFixed(2)}
                    </span>

                    {product.discount > 0 && (
                      <span className="text-sm text-gray-400 line-through ml-2">
                        ${Number(product.price).toFixed(2)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleAddToCart(product)}
                    aria-label={`Add ${product.title} to cart`}
                    className="w-10 h-10 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {featuredProducts.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No featured products available.
        </p>
      )}
    </section>
  );
};

export default FeaturedProducts;
