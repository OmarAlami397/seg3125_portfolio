import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { products } from "../data/products";

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [toast, setToast] = useState("");

  function showToast(message) {
    setToast(message);

    window.setTimeout(() => {
      setToast("");
    }, 2400);
  }

  function addToCart(productId, size, quantity = 1) {
    const key = `${productId}-${size}`;

    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.key === key,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.key === key
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item,
        );
      }

      return [
        ...currentCart,
        {
          key,
          productId,
          size,
          quantity,
        },
      ];
    });

    const product = products.find(
      (item) => item.id === productId,
    );

    showToast(
      `${product?.name ?? "Item"} was added to your cart.`,
    );
  }

  function updateQuantity(key, quantity) {
    if (quantity < 1) {
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.key === key
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    );
  }

  function removeFromCart(key) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.key !== key),
    );

    showToast("Item removed from your cart.");
  }

  function clearCart() {
    setCart([]);
  }

  const cartItems = useMemo(
    () =>
      cart
        .map((item) => ({
          ...item,
          product: products.find(
            (product) =>
              product.id === item.productId,
          ),
        }))
        .filter((item) => item.product),
    [cart],
  );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0,
  );

  const shipping =
    subtotal === 0 || subtotal >= 150
      ? 0
      : 12.99;

  const tax = subtotal * 0.13;
  const total = subtotal + shipping + tax;

  const value = {
    cartItems,
    cartCount,
    subtotal,
    shipping,
    tax,
    total,
    toast,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error(
      "useShop must be used inside ShopProvider",
    );
  }

  return context;
}