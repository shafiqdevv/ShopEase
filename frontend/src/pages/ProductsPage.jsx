
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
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
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryFromURL = searchParams.get("category");

  const [filters, setFilters] = useState({
    category: categoryFromURL || "All",
    minPrice: "",
    maxPrice: "",
    rating: "All",
  });

  // Sync category filter with URL
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: categoryFromURL || "All",
    }));
  }, [categoryFromURL]);

  // Update URL when category filter changes
  const handleSetFilters = (nextFilters) => {
    setFilters(nextFilters);

    if (nextFilters.category === "All") {
      searchParams.delete("category");
    } else {
      const selectedCategory = categories.find(
        (category) =>
          String(category.id) === String(nextFilters.category) ||
          category.slug === nextFilters.category
      );

      searchParams.set(
        "category",
        selectedCategory?.slug || nextFilters.category
      );
    }

    setSearchParams(searchParams);
  };

  const [sortBy, setSortBy] = useState("featured");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleCreateClick = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleUpdateClick = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleSubmitProduct = async (productData) => {
    try {
      setIsSubmitting(true);

      if (editingProduct) {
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

    if (filters.category !== "All") {
      result = result.filter((product) => {
        const productCategory =
          typeof product.category === "object"
            ? product.category?.slug
            : product.category;

        return (
          String(productCategory) === String(filters.category) ||
          String(product.category) === String(
            categories.find(
              (category) => category.slug === filters.category
            )?.id
          )
        );
      });
    }

    if (filters.minPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price) >= Number(filters.minPrice)
      );
    }

    if (filters.maxPrice !== "") {
      result = result.filter(
        (product) =>
          Number(product.price) <= Number(filters.maxPrice)
      );
    }

    if (filters.rating !== "All") {
      result = result.filter(
        (product) =>
          Number(product.rate) >= Number(filters.rating)
      );
    }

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
  }, [products, filters, sortBy, categories]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Our Products
            </h1>

            <p className="mt-2 text-gray-500">
              Discover products you'll love.
            </p>
          </div>

          <button
            onClick={handleCreateClick}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Plus size={20} />
            Create Product
          </button>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">

          <ProductFilters
            filters={filters}
            setFilters={handleSetFilters}
            categories={categories}
          />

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

      {isSubmitting && (
        <div className="fixed bottom-5 right-5 rounded-lg bg-black px-4 py-3 text-white">
          Saving product...
        </div>
      )}

    </main>
  );
};

export default ProductsPage;
