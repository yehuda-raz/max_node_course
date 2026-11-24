const fs = require("fs").promises;

const path = require("path");
const rootDir = require("../util/path");
const p = path.join(rootDir, "data", "products.json");

const getProductsFromFile = async () => {
  const fileContent = await fs.readFile(p);
  return JSON.parse(fileContent);
};

module.exports = class Product {
  constructor(tit, imageUrl, description, price) {
    this.title = tit;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  async save() {
    this.id = Math.random().toString();
    const products = await getProductsFromFile();
    products.push(this);
    await fs.writeFile(p, JSON.stringify(products));
  }

  static async fetchAll() {
    return getProductsFromFile();
  }

  static async findById(id) {
    const products = await getProductsFromFile();
    return products.find(({ id: productId }) => productId === id);
  }
};
