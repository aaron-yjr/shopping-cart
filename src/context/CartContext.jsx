import { createContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";

export const CartContext = createContext(null);

const STORAGE_KEY = "cart";

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

const sameLine = (item, productId, size) => item.product.id === productId && item.size === size;

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const value = useMemo(() => {
    const addItemToCart = (product, size) =>
      setCartItems((prev) =>
        prev.some((item) => sameLine(item, product.id, size))
          ? prev.map((item) => (sameLine(item, product.id, size) ? { ...item, quantity: item.quantity + 1 } : item))
          : [...prev, { product, size, quantity: 1 }],
      );

    const removeItemFromCart = (productId, size) =>
      setCartItems((prev) => prev.filter((item) => !sameLine(item, productId, size)));

    const increaseQuantity = (productId, size) =>
      setCartItems((prev) =>
        prev.map((item) => (sameLine(item, productId, size) ? { ...item, quantity: item.quantity + 1 } : item)),
      );

    const decreaseQuantity = (productId, size) =>
      setCartItems((prev) =>
        prev.flatMap((item) => {
          if (!sameLine(item, productId, size)) return [item];
          return item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : [];
        }),
      );

    const clearCart = () => setCartItems([]);

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

    return {
      cartItems,
      itemCount,
      subtotal,
      addItemToCart,
      removeItemFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
    };
  }, [cartItems]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
