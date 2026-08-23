import React, { createContext, useState, useEffect } from "react";
import { allProducts } from "../assets/assets";

export const ShopContext = createContext(null);

// Default Cart (Agar pehle se koi data nahi hai)
const getDefaultCart = () => {
  let cart = {};
  for (let i = 0; i < 300; i++) { 
    cart[i] = 0;
  }
  return cart;
};

const ShopContextProvider = (props) => {
  
  // ✅ CHANGE 1: Cart ko LocalStorage se initialize karein
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems');
    // Agar saved data hai toh wo use karo, warna default cart lo
    return savedCart ? JSON.parse(savedCart) : getDefaultCart();
  });

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlistItems');
    return savedWishlist ? JSON.parse(savedWishlist) : {};
  });

  const [token, setToken] = useState(localStorage.getItem('token') || "");

  // Login Token Save Logic
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  // ✅ CHANGE 2: Jab bhi Cart badle, use LocalStorage mein save karo
  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  // ✅ CHANGE 3: Wishlist ko bhi save karo
  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // --- CART FUNCTIONS ---
  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const updateCartItemCount = (newAmount, itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: newAmount }));
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = allProducts.find((product) => product.id === Number(item));
        if (itemInfo) {
            totalAmount += cartItems[item] * itemInfo.price;
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = () => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItem += cartItems[item];
      }
    }
    return totalItem;
  };

  // --- WISHLIST FUNCTIONS ---
  const addToWishlist = (itemId) => {
    setWishlistItems((prev) => ({ ...prev, [itemId]: true }));
  };

  const removeFromWishlist = (itemId) => {
    setWishlistItems((prev) => {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
    });
  };

  const contextValue = {
    allProducts,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartItemCount,
    getTotalCartItems,
    getTotalCartAmount,
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;