const fs = require("fs");

const path = require("path");
const rootDir = require("../util/path");
const p = path.join(rootDir, "data", "products.json");
const Cart = require("./cart");

const getProductsFromFile = (cb) => {
  fs.readFile(p, (error, fileContent) => {
    if (error) {
      return cb([]);
    }
    cb(JSON.parse(fileContent));
  });
};

module.exports = class Product {
  constructor(id = null, tit, imageUrl, price, description) {
    this.id = id;
    this.title = tit;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  save() {
    getProductsFromFile((products) => {
      if (this.id) {
        const productIndex = products.findIndex(
          ({ id: prodId }) => prodId === this.id,
        );
        const updateProducts = [...products];
        updateProducts[productIndex] = this;
        fs.writeFile(p, JSON.stringify(updateProducts), (err) => {
          console.log(err);
        });
      } else {
        this.id = Math.random().toString();
        products.push(this);
        fs.writeFile(p, JSON.stringify(products), (err) => {
          console.log(err);
        });
      }
    });
  }

  static deleteByID(id, cb) {
    this.fetchAll((products) => {
      const { price } = products.find(({ id: pid }) => pid === id);
      const newProducts = products.filter(({ id: pid }) => pid !== id);
      fs.writeFile(p, JSON.stringify(newProducts), (err) => {
        if (!err) {
          Cart.deleteProduct( id,price, (id) => {
            cb();
          });
        }
      });
    });
  }

  static fetchAll(cb) {
    getProductsFromFile(cb);
  }

  static findById(id, cb) {
    getProductsFromFile((products) => {
      const product = products.find(({ id: pid }) => pid === id);
      cb(product);
    });
  }
};
