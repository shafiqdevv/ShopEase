
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import ProductGallery from "../components/Products/ProductGallery";
import ProductInfo from "../components/ProductDetails/ProductInfo";
import QuantitySelector from "../components/ProductDetails/QuantitySelector";
import RelatedProducts from "../components/ProductDetails/RelatedProducts";

import { useCart } from "../context/CartContext";

const ProductDetailsPage = ({ products = [] }) => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  // Find product from Django API data
  const apiProduct = products.find(
    (item) => String(item.id) === String(id)
  );

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  // Product Not Found
  if (!apiProduct) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Product Not Found
        </h1>

        <Link
          to="/products"
          className="text-blue-600 hover:underline"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  // Convert Django product data to detail-page format
  const discount = Number(apiProduct.discount || 0);
  const originalPrice = Number(apiProduct.price || 0);

  const product = {
    ...apiProduct,

    name: apiProduct.title || apiProduct.name,
    rating: Number(apiProduct.rate || 0),

    oldPrice: discount > 0 ? originalPrice : null,

    price:
      originalPrice -
      (originalPrice * discount) / 100,

    images:
      apiProduct.images?.length > 0
        ? apiProduct.images
        : apiProduct.image
          ? [apiProduct.image]
          : [],

    reviews: apiProduct.reviews || 0,
  };

  // Find Related Products
  const relatedProducts = products
    .filter((item) => {
      const currentCategory =
        typeof apiProduct.category === "object"
          ? apiProduct.category?.id
          : apiProduct.category;

      const itemCategory =
        typeof item.category === "object"
          ? item.category?.id
          : item.category;

      return (
        String(itemCategory) === String(currentCategory) &&
        String(item.id) !== String(apiProduct.id)
      );
    })
    .map((item) => ({
      ...item,
      name: item.title || item.name,
      rating: Number(item.rate || 0),
    }));

  // Add to Cart
  const handleAddToCart = () => {
    addToCart(apiProduct, quantity);
  };

  return (
    <main className="min-h-screen bg-white px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <span>/</span>

          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>

          <span>/</span>

          <span className="text-gray-900">
            {product.name}
          </span>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

          <ProductGallery
            images={product.images}
            productName={product.name}
          />

          <div className="flex flex-col gap-6">
            <ProductInfo
              product={product}
              onAddToCart={handleAddToCart}
            />

            <QuantitySelector
              quantity={quantity}
              setQuantity={setQuantity}
              max={99}
            />
          </div>

        </div>

        {/* Related Products */}
        <RelatedProducts
          products={relatedProducts}
          currentProductId={product.id}
        />

      </div>
    </main>
  );
};

export default ProductDetailsPage;
