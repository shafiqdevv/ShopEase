import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

// API Services
import { getCategories } from "./services/categoryService";
import { getProducts } from "./services/productService";

// Navbar
import Navbar from "./components/Navbar/Navbar";

// Home Components
import HeroSection from "./components/Home/HeroSection";
import CategorySection from "./components/Home/CategorySection";
import FeaturedProducts from "./components/Home/FeaturedProducts";
import NewArrivals from "./components/Home/NewArrivals";
import PromotionalBanner from "./components/Home/PromotionalBanner";
import Newsletter from "./components/Home/Newsletter";

// Pages
import CategoriesPage from "./pages/CategoriesPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/Routes/ProtectedRoute";

// Home Page
// TIP: Pass shared data to components that need it.
const HomePage = ({ categories, products }) => {
  return (
    <>
      <HeroSection />

      <CategorySection categories={categories} />

      <FeaturedProducts products={products} />

      <NewArrivals products={products} />

      <PromotionalBanner />

      <Newsletter />
    </>
  );
};

// Main App
function App() {
  // Shared categories and products
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  // Loading state
  const [isLoading, setIsLoading] = useState(true);

  // Fetch categories and products from Django
  useEffect(() => {
    async function loadData() {
      try {
        const [categoryResponse, productResponse] = await Promise.all([
          getCategories(),
          getProducts(),
        ]);

        // Save API data in state
        setCategories(categoryResponse.data);
        setProducts(productResponse.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // Show loading while fetching data
  if (isLoading) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={<HomePage categories={categories} products={products} />}
        />
        {/* Products Page */}
        <Route
          path="/products"
          element={
            <ProductsPage
              categories={categories}
              products={products}
              setProducts={setProducts}
            />
          }
        />
        {/* Product Details */}
        <Route
          path="/products/:id"
          element={<ProductDetailsPage products={products} />}
        />
        {/* Categories Page */}
        <Route
          path="/categories"
          element={
            <CategoriesPage
              categories={categories}
              setCategories={setCategories}
            />
          }
        />
        //About page
        <Route path="/about" element={<AboutPage />} />
        {/* Cart */}
        <Route path="/cart" element={<CartPage />} />
        {/* Wishlist */}
        <Route path="/wishlist" element={<WishlistPage />} />
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
        </Route>
        //Login page
        <Route path="/login" element={<LoginPage />} />
        //Register page
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}

export default App;
