
import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import ProductFilters from "../components/Products/ProductFilters";
import ProductSort from "../components/Products/ProductSort";
import ProductGrid from "../components/Products/ProductGrid";
import ProductForm from "../components/Products/ProductForm";

import {
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";

import { useCart } from "../context/CartContext";

const ProductsPage = ({
  products = [],
  categories = [],
  setProducts,
}) => {
  const [filters, setFilters] = useState({
    category: "All",
    minPrice: "",
    maxPrice: "",
    rating: "All",
  });

  const [sortBy, setSortBy] = useState("featured");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addToCart } = useCart();

  // Add to Cart
  const handleAddToCart = (product) => {
    addToCart(product);
  };

  // Open Create Form
  const handleCreateClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  // Open Update Form
  const handleUpdateClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  // Create or Update Product
  const handleSubmitProduct = async (productData) => {
    try {
      setIsSubmitting(true);

      if (editingProduct) {
        // Update Product
        const response = await updateProduct(
          editingProduct.id,
          productData
        );

        setProducts((prev) =>
          prev.map((product) =>
            product.id === editingProduct.id
              ? response.data
              : product
          )
        );
      } else {
        // Create Product
        const response = await createProduct(productData);

        setProducts((prev) => [...prev, response.data]);
      }

      setIsFormOpen(false);
      setEditingProduct(null);

    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;

    try {
      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter((product) => product.id !== id)
      );

    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };

  // Filtering and Sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (filters.category !== "All") {
      result = result.filter(
        (product) =>
          String(product.category) === String(filters.category)
      );
    }

    // Minimum Price
    if (filters.minPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price) >= Number(filters.minPrice)
      );
    }

    // Maximum Price
    if (filters.maxPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price) <= Number(filters.maxPrice)
      );
    }

    // Rating Filter
    if (filters.rating !== "All") {
      result = result.filter(
        (product) =>
          Number(product.rate) >= Number(filters.rating)
      );
    }

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;

      case "price-high":
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;

      case "rating":
        result.sort((a, b) => Number(b.rate) - Number(a.rate));
        break;

      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.created_at) - new Date(a.created_at)
        );
        break;

      default:
        break;
    }

    return result;
  }, [products, filters, sortBy]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Our Products
            </h1>

            <p className="mt-2 text-gray-500">
              Discover products you'll love.
            </p>
          </div>

          {/* Create Product */}
          <button
            onClick={handleCreateClick}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Plus size={20} />
            Create Product
          </button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">

          {/* Filters */}
          <ProductFilters
            filters={filters}
            setFilters={setFilters}
            categories={categories}
          />

          {/* Products */}
          <div className="min-w-0 flex-1">

            <ProductSort
              sortBy={sortBy}
              setSortBy={setSortBy}
              productsCount={filteredProducts.length}
            />

            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              onUpdate={handleUpdateClick}
              onDelete={handleDeleteProduct}
            />

          </div>
        </div>
      </div>

      {/* Product Form */}
      <ProductForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        onSubmit={handleSubmitProduct}
        categories={categories}
        editingProduct={editingProduct}
      />

      {/* Loading */}
      {isSubmitting && (
        <div className="fixed bottom-5 right-5 rounded-lg bg-black px-4 py-3 text-white">
          Saving product...
        </div>
      )}

    </main>
  );
};

export default ProductsPage;
