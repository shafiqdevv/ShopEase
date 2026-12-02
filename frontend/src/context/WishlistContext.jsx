
import { createContext, useContext, useEffect, useState } from "react";
import { useToast } from "./ToastContext";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { showToast } = useToast();

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Save Wishlist to LocalStorage
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Add Product to Wishlist
  const addToWishlist = (product) => {
    const exists = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (exists) {
      showToast("This product is already in your favorites!");
      return;
    }

    setWishlistItems((prevItems) => [...prevItems, product]);

    // TIP: Show green notification with a link to Wishlist
    showToast("Added to your favorites!", {
      text: "View Favorites",
      path: "/wishlist",
    });
  };

  // Remove Product from Wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems((prevItems) =>
      prevItems.filter((item) => item.id !== id)
    );

    // TIP: Show red notification when removing a favorite
    showToast("Removed from your favorites.", null, "error");
  };

  // Toggle Wishlist
  const toggleWishlist = (product) => {
    const exists = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (exists) {
      setWishlistItems((prevItems) =>
        prevItems.filter((item) => item.id !== product.id)
      );

      // TIP: Show red notification when removing a favorite
      showToast("Removed from your favorites.", null, "error");
    } else {
      setWishlistItems((prevItems) => [...prevItems, product]);

      // TIP: Show green notification when adding a favorite
      showToast("Added to your favorites!", {
        text: "View Favorites",
        path: "/wishlist",
      });
    }
  };

  // Check Wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some((item) => item.id === id);
  };

  // Wishlist Count
  const wishlistCount = wishlistItems.length;

  const value = {
    wishlistItems,
    wishlistCount,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

// Custom Hook
export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
};
