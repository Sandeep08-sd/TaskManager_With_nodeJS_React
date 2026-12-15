export const products = [
  { id: 1, name: "Keyboard", price: 1400, inStock: true },
  { id: 2, name: "Mouse", price: 800, inStock: false },
  { id: 3, name: "Monitor", price: 4000, inStock: true },
  { id: 4, name: "Printer", price: 50000, inStock: false },
];

/**
 * Finds a single product by ID, or undefined if not found.
 * @param {number} productId
 */
export function getProductById(productId) {
  if (typeof productId !== "number") {
    return undefined;
  }
  return products.find((item) => item.id === productId);
}

/**
 * Returns all products currently in stock.
 */
export function getAvailableProducts() {
  return products.filter((item) => item.inStock === true);
}