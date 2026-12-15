// Importing from Export.js
import {
  products,
  getProductById,
  getAvailableProducts,
} from "./12-Export.js";

console.log("All products:", products);
console.log("Product with id 2:", getProductById(2));
console.log("Available products:", getAvailableProducts());