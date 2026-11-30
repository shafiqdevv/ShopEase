
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  Star,
  Pencil,
  Trash2,
} from "lucide-react";

import { useWishlist } from "../../context/WishlistContext";

const ProductCard = ({
  product,
  onAddToCart,
  onUpdate,
  onDelete,
}) => {
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isWishlisted = isInWishlist(product.id);

  const discountPrice =
    Number(product.price) -
    (Number(product.price) * Number(product.discount)) / 100;

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-md"
        >
          <Heart
            size={20}
            className={
              isWishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4">

        <h3 className="font-semibold text-gray-900">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1 text-yellow-500">
          <Star size={15} fill="currentColor" />

          <span className="text-sm text-gray-700">
            {product.rate}
          </span>
        </div>

        {/* Price */}
        <div className="mt-3">
          {product.discount > 0 ? (
            <>
              <span className="font-bold text-gray-900">
                ${discountPrice.toFixed(2)}
              </span>

              <span className="ml-2 text-sm text-gray-400 line-through">
                ${Number(product.price).toFixed(2)}
              </span>
            </>
          ) : (
            <span className="font-bold text-gray-900">
              ${Number(product.price).toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex items-center justify-between gap-2">

          {/* Add to Cart */}
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-gray-900 p-2 text-white hover:bg-blue-600"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>

          {/* Update */}
          <button
            type="button"
            onClick={() => onUpdate(product)}
            className="rounded-lg bg-blue-100 p-2 text-blue-600 hover:bg-blue-200"
            aria-label="Edit product"
          >
            <Pencil size={18} />
          </button>

          {/* Delete */}
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            className="rounded-lg bg-red-100 p-2 text-red-600 hover:bg-red-200"
            aria-label="Delete product"
          >
            <Trash2 size={18} />
          </button>

        </div>
      </div>
    </div>
  );
};

export default ProductCard;
