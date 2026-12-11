"use client";

import { createContext, useContext, useState, useCallback, useSyncExternalStore, ReactNode, ReactElement } from "react";

export interface BulkEnquiryItem {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  shortDescription?: string;
  imageUrl?: string;
  imageAlt?: string;
  packagingInfo?: string;
  quantity: number;
  addedAt: string;
}

export interface BulkEnquiryState {
  items: BulkEnquiryItem[];
  isOpen: boolean;
}

interface BulkEnquiryContextValue extends BulkEnquiryState {
  addItem: (item: Omit<BulkEnquiryItem, "quantity" | "addedAt">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearAll: () => void;
  togglePanel: () => void;
  closePanel: () => void;
  openPanel: () => void;
  totalItems: number;
  totalQuantity: number;
}

const BulkEnquiryContext = createContext<BulkEnquiryContextValue | null>(null);

const STORAGE_KEY = "am-trading-bulk-enquiry";

function saveToStorage(items: BulkEnquiryItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn("Failed to save bulk enquiry to localStorage:", e);
  }
}

const EMPTY_ITEMS: BulkEnquiryItem[] = [];

function readStoredItems(): BulkEnquiryItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return EMPTY_ITEMS;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? (parsed as BulkEnquiryItem[]) : EMPTY_ITEMS;
  } catch (e) {
    console.warn("Failed to load bulk enquiry from localStorage:", e);
    return EMPTY_ITEMS;
  }
}

// Hydration-safe external store: server snapshot is always [], client
// snapshot reads localStorage. No setState-in-effect, no mismatch.
const storeListeners = new Set<() => void>();
let storeCache: BulkEnquiryItem[] | null = null;

function subscribeToStore(onChange: () => void) {
  storeListeners.add(onChange);
  return () => {
    storeListeners.delete(onChange);
  };
}

function getStoreSnapshot(): BulkEnquiryItem[] {
  if (storeCache === null) {
    storeCache = readStoredItems();
  }
  return storeCache;
}

function getServerSnapshot(): BulkEnquiryItem[] {
  return EMPTY_ITEMS;
}

function setStoreItems(next: BulkEnquiryItem[]) {
  storeCache = next;
  saveToStorage(next);
  storeListeners.forEach((listener) => listener());
}

/** Test-only: drop cached snapshot so next read re-reads localStorage. */
export function __resetBulkEnquiryStoreForTests() {
  storeCache = null;
  storeListeners.clear();
}

export function BulkEnquiryProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(subscribeToStore, getStoreSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((item: Omit<BulkEnquiryItem, "quantity" | "addedAt">) => {
    const prev = getStoreSnapshot();
    const existingIndex = prev.findIndex((p) => p.id === item.id);
    if (existingIndex >= 0) {
      const updated = [...prev];
      updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + 1 };
      setStoreItems(updated);
    } else {
      setStoreItems([...prev, { ...item, quantity: 1, addedAt: new Date().toISOString() }]);
    }
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setStoreItems(getStoreSnapshot().filter((p) => p.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setStoreItems(
      getStoreSnapshot().map((p) => (p.id === id ? { ...p, quantity: Math.max(1, quantity) } : p))
    );
  }, [removeItem]);

  const clearAll = useCallback(() => {
    setStoreItems(EMPTY_ITEMS);
    setIsOpen(false);
  }, []);

  const togglePanel = useCallback(() => setIsOpen((prev) => !prev), []);
  const closePanel = useCallback(() => setIsOpen(false), []);
  const openPanel = useCallback(() => setIsOpen(true), []);

  const totalItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const value: BulkEnquiryContextValue = {
    items,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearAll,
    togglePanel,
    closePanel,
    openPanel,
    totalItems,
    totalQuantity,
  };

  const element: ReactElement = (
    <BulkEnquiryContext.Provider value={value}>
      {children}
    </BulkEnquiryContext.Provider>
  );

  return element;
}

export function useBulkEnquiry() {
  const context = useContext(BulkEnquiryContext);
  if (!context) {
    throw new Error("useBulkEnquiry must be used within a BulkEnquiryProvider");
  }
  return context;
}

export type { BulkEnquiryContextValue };