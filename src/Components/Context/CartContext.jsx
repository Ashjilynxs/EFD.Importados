import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "efd-cart";

const getProductId = (product) =>
  product?.id ??
  product?.slug ??
  product?.name;

const normalizeQuantity = (quantity) => {
  const value = Number(quantity);

  if (!Number.isFinite(value) || value < 1) {
    return 1;
  }

  return Math.floor(value);
};

const loadStoredCart = () => {
  try {
    const storedCart = localStorage.getItem(STORAGE_KEY);

    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart)
      ? parsedCart
      : [];
  } catch (error) {
    console.error(
      "Erro ao carregar o carrinho:",
      error
    );

    return [];
  }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] =
    useState(loadStoredCart);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(cartItems)
      );
    } catch (error) {
      console.error(
        "Erro ao salvar o carrinho:",
        error
      );
    }
  }, [cartItems]);

  const addToCart = (
    product,
    selectedQuantity = 1
  ) => {
    if (!product) {
      console.error(
        "Produto inválido ao adicionar ao carrinho."
      );

      return;
    }

    const productId = getProductId(product);
    const quantity =
      normalizeQuantity(selectedQuantity);

    if (productId === undefined || productId === null) {
      console.error(
        "O produto precisa possuir id, slug ou nome."
      );

      return;
    }

    setCartItems((currentItems) => {
      const existingProduct =
        currentItems.find(
          (item) =>
            String(getProductId(item)) ===
            String(productId)
        );

      if (existingProduct) {
        return currentItems.map((item) =>
          String(getProductId(item)) ===
          String(productId)
            ? {
                ...item,
                quantity:
                  normalizeQuantity(
                    item.quantity
                  ) + quantity,
              }
            : item
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          id: productId,
          price: Number(product.price) || 0,
          quantity,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((currentItems) =>
      currentItems.filter(
        (item) =>
          String(getProductId(item)) !==
          String(productId)
      )
    );
  };

  const increaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        String(getProductId(item)) ===
        String(productId)
          ? {
              ...item,
              quantity:
                normalizeQuantity(
                  item.quantity
                ) + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (productId) => {
    setCartItems((currentItems) =>
      currentItems
        .map((item) => {
          if (
            String(getProductId(item)) !==
            String(productId)
          ) {
            return item;
          }

          return {
            ...item,
            quantity:
              normalizeQuantity(
                item.quantity
              ) - 1,
          };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          (Number(item.price) || 0) *
            normalizeQuantity(item.quantity),
        0
      ),
    [cartItems]
  );

  const cartCount = useMemo(
    () =>
      cartItems.reduce(
        (total, item) =>
          total +
          normalizeQuantity(item.quantity),
        0
      ),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      increaseQuantity,
      decreaseQuantity,
      clearCart,
    }),
    [cartItems, cartCount, subtotal]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart precisa ser usado dentro de CartProvider."
    );
  }

  return context;
}