import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { z } from "zod";

import { getProductById } from "@/services/catalog";
import type { CartItem, CartLine, CartTotals, VariantSelection } from "@/types/cart";
import type { Product } from "@/types/product";
import {
  cartItemKey,
  computeTotals,
  describeSelection,
  maxQuantity,
  validateSelection,
  type SelectionCheck,
} from "@/utils/cart";
import { currentPriceCents } from "@/utils/price";

const STORAGE_KEY = "loja:carrinho:v1";

const storedCartSchema = z.array(
  z.object({
    productId: z.string(),
    selection: z.record(z.string(), z.string()),
    quantity: z.number().int().positive(),
  }),
);

interface CartContextValue {
  lines: CartLine[];
  totals: CartTotals;
  /** `false` até o carrinho salvo ser lido do navegador. */
  ready: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, selection: VariantSelection, quantity: number) => SelectionCheck;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Descarta itens salvos que não existem mais ou ficaram inválidos no catálogo. */
function sanitize(items: CartItem[]): CartItem[] {
  const result: CartItem[] = [];
  for (const item of items) {
    const product = getProductById(item.productId);
    if (!product) continue;
    const quantity = Math.min(item.quantity, maxQuantity(product));
    if (quantity < 1) continue;
    if (!validateSelection(product, item.selection, quantity).ok) continue;
    result.push({ ...item, quantity });
  }
  return result;
}

function readStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = storedCartSchema.safeParse(JSON.parse(raw));
    return parsed.success ? sanitize(parsed.data) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setItems(readStoredCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Navegador sem armazenamento disponível: o carrinho vale só para esta visita.
    }
  }, [items, ready]);

  const addItem = useCallback(
    (product: Product, selection: VariantSelection, quantity: number): SelectionCheck => {
      const key = cartItemKey(product.id, selection);
      const existing = items.find((item) => cartItemKey(item.productId, item.selection) === key);
      const nextQuantity = (existing?.quantity ?? 0) + quantity;
      const check = validateSelection(product, selection, nextQuantity);
      if (!check.ok) return check;
      setItems((current) => {
        const found = current.some((item) => cartItemKey(item.productId, item.selection) === key);
        if (!found)
          return [...current, { productId: product.id, selection, quantity: nextQuantity }];
        return current.map((item) =>
          cartItemKey(item.productId, item.selection) === key
            ? { ...item, quantity: nextQuantity }
            : item,
        );
      });
      return { ok: true };
    },
    [items],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((current) =>
      current.flatMap((item) => {
        if (cartItemKey(item.productId, item.selection) !== key) return [item];
        const product = getProductById(item.productId);
        if (!product) return [];
        const clamped = Math.min(Math.max(Math.trunc(quantity), 1), maxQuantity(product));
        return [{ ...item, quantity: clamped }];
      }),
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((current) =>
      current.filter((item) => cartItemKey(item.productId, item.selection) !== key),
    );
  }, []);

  const lines = useMemo<CartLine[]>(() => {
    const result: CartLine[] = [];
    for (const item of items) {
      const product = getProductById(item.productId);
      if (!product) continue;
      result.push({
        key: cartItemKey(item.productId, item.selection),
        product,
        selection: item.selection,
        quantity: item.quantity,
        variantLabel: describeSelection(product, item.selection),
        unitOriginalCents: product.originalPriceCents,
        unitPriceCents: currentPriceCents(product),
        image: product.images[0],
      });
    }
    return result;
  }, [items]);

  const totals = useMemo(() => computeTotals(lines), [lines]);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totals,
      ready,
      isOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
    }),
    [lines, totals, ready, isOpen, openCart, closeCart, addItem, updateQuantity, removeItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro de <CartProvider>.");
  return context;
}
