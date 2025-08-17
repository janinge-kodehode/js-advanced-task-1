const products = [
  { name: "Smartphone", price: 800, category: "electronics" },
  { name: "Headphones", price: 150, category: "electronics" },
  { name: "Coffee Maker", price: 100, category: "home appliances" },
  { name: "Blender", price: 250, category: "home appliances" },
  { name: "Laptop", price: 1200, category: "electronics" },
  { name: "T-shirt", price: 50, category: "clothing" },
  { name: "Sneakers", price: 300, category: "clothing" },
];

const underTwoHundred = products.filter((item) => item.price <= 200);
console.log(underTwoHundred);

const productNames = products.map((name) => name.name);
console.log(productNames);

const sortedElectronics = products
  .filter((cat) => cat.category === "electronics")
  .map((cat) => cat.name);
console.log(sortedElectronics);

const expensive = products.some((item) => item.price >= 1000);
console.log(expensive);

const sum = products.reduce((acc, currentValue) => acc + currentValue.price, 0);
console.log(sum);
