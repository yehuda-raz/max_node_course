const fs = require("fs");
const path = require("path");

const rootDir = require("../util/path");
const p = path.join(rootDir, "data", "cart.json");

const getCartFromFile = (cb) => {
  fs.readFile(p, (error, fileContent) => {
    if (error) {
      return cb([]);
    }
    cb(JSON.parse(fileContent));
  });
};

module.exports = class Cart {
  static addProducts(id, productPrice) {
    //Fetch the pre product
    fs.readFile(p, (error, fileContent) => {
      let cart = { products: [], totalPrice: 0 };
      if (!error) {
        cart = JSON.parse(fileContent);
      }

      const existingProductIndex = cart.products.findIndex(
        (prod) => prod.id === id,
      );
      const existingProduct = cart.products[existingProductIndex];
      let updateProduct;
      if (existingProduct) {
        updateProduct = { ...existingProduct };
        updateProduct.qty = updateProduct.qty + 1;

        cart.products = [...cart.products];
        cart.products[existingProductIndex] = updateProduct;
      } else {
        updateProduct = { id, qty: 1 };
        cart.products = [...cart.products, updateProduct];
      }

      cart.totalPrice = +cart.totalPrice + +productPrice;

      fs.writeFile(p, JSON.stringify(cart), (err) => {});
    });

    // getCartFromFile((productsIds) => {
    //   const productIndex = products.findIndex((pid) => pid === id);
    //   //cb(product);
    //   console.log(productsIds);
    //   if (index !== -1) {
    //     productsIds.splice(index, 1);
    //   } else {
    //     productsIds.push();
    //   }
    //   console.log(productsIds);
    //   fs.writeFile(p, JSON.stringify(productsIds), (err) => {
    //     console.log(err);
    //   });
    // });
  }
};
