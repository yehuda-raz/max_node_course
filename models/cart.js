const fs = require("fs");
const path = require("path");

const rootDir = require("../util/path");
const { getAddProducts } = require("../controllers/admin");
const p = path.join(rootDir, "data", "cart.json");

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

  static deleteProduct(id, price, cb) {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        return;
      }
      const cart = JSON.parse(fileContent);
      const updateCart = { ...cart };

      // ההצעה של מקס
      if (1) {
        const product = updateCart.products.find((prod) => prod.id === id);
        if (!product) {
          return cb();
        }
        const productQty = product.qty;

        updateCart.products = updateCart.products.filter(
          (prod) => prod.id !== id,
        );
        updateCart.totalPrice = updateCart.totalPrice - price * productQty;

        fs.writeFile(p, JSON.stringify(updateCart), (err) => {
          return cb();
        });
      }

      // ההצעה שלי
      if (0) {
        const existingProductIndex = cart.products.findIndex(
          (prod) => prod.id === id,
        );
        const existingProduct = cart.products[existingProductIndex];

        if (existingProduct) {
          updateCart.totalPrice =
            +cart.totalPrice - +existingProduct.qty * +price;
          updateCart.products.splice(existingProductIndex, 1);

          fs.writeFile(p, JSON.stringify(updateCart), (err) => {
            cb();
          });
        }
      }
    });
  }

  // static getProducts(cb) {
  //   fs.readFile(p, (err, fileContent) => {
  //     if (err) {
  //       return;
  //     }
  //     const cart = JSON.parse(fileContent);

  //     const productsData = [];

  //     const { products: cartProducts } = cart;
  //     if (cartProducts) {
  //       const productFile = path.join(rootDir, "data", "products.json");
  //       fs.readFile(productFile, (err, pfileContent) => {
  //         const productsData = JSON.parse(pfileContent);

  //         const idSet = new Set(cartProducts.map((item) => item.id));
  //         const filteredItems = productsData.filter((item) =>
  //           idSet.has(item.id),
  //         );
  //         cb(filteredItems);
  //       });
  //     } else {
  //       cb([]);
  //     }
  //   });
  // }

  static getCart(cb) {
    fs.readFile(p, (err, fileContent) => {
      if (err) {
        cb(null);
      }
      cb(JSON.parse(fileContent));
    });
  }
};
