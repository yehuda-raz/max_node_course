const fs = require("fs");

const path = require("path");
const rootDir = require("../util/path");
const p = path.join(rootDir, "data", "products.json");

const getAddProductsFile = (cb) => {
  fs.readFile(p, (error, fileContent) => {
    if (error) {
      return cb([]);
    }
    cb(JSON.parse(fileContent));
  });
};

module.exports = class Product {
  constructor(tit, imageUrl, description, price) {
    this.title = tit;
    this.imageUrl = imageUrl;
    this.description = description;
    this.price = price;
  }

  save() {
    getAddProductsFile((products) => {
      products.push(this);
      fs.writeFile(p, JSON.stringify(products), (err) => {
        console.log(err);
      });
    });

    // const p = path.join(rootDir, "data", "products.json");
    // fs.readFile(p, (error, fileContent) => {
    //   let products = [];

    //   if (!error) {
    //     products = JSON.parse(fileContent);
    //   }

    //   products.push(this);
    //   fs.writeFile(p, JSON.stringify(products), (err) => {
    //     console.log(err);
    //   });
    // });
  }

  static fetchAll(cb) {
    const p = path.join(rootDir, "data", "products.json");
    fs.readFile(p, (error, fileContent) => {
      if (!error) {
        return [];
      }
      return JSON.parse(fileContent);
    });

    getAddProductsFile(cb);
  }
};
