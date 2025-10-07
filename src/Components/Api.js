// src/Api.js

let products = [
  { id: 1, name: "Product 1" },
  { id: 2, name: "Product 2" },
];

// Simulate GET API
export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([...products]); // return a copy
    }, 500);
  });
}

// Simulate POST API
export function addProduct(name) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newProduct = { id: products.length + 1, name };
      products.push(newProduct);
      resolve(newProduct);
    }, 500);
  });
}
