const { response } = require("express");
const Product = require("../models/product");
const Cart = require("../models/cart");

exports.getProducts = (req, res, next) => {
  Product.fetchAll()
    .then(([products, filedData]) => {
      res.render("shop/product-list", {
        prods: products,
        pageTitle: "All products",
        path: "/products",
      });
    })
    .catch((err) => console.log(err));
};

exports.getProduct = (req, res, next) => {
  const productId = req.params.productId;

  Product.findById(productId).then(([product]) => {
    res.render("shop/product-detail", {
      product: product[0],
      pageTitle: "All products",
      path: "/products",
    });
  });

  // Product.findById(productId, (product) => {
  //   res.render("shop/product-detail", {
  //     product: product,
  //     pageTitle: "All products",
  //     path: "/products",
  //   });
  // });
};

exports.getIndex = (req, res, next) => {
  Product.fetchAll()
    .then(([row, filedData]) => {
      res.render("shop/index", {
        prods: row,
        pageTitle: "Shop",
        path: "/",
      });
    })
    .catch((err) => console.log(err));
};

exports.getCart = (req, res, next) => {
  if (0) {
    Cart.getProducts((products) => {
      res.render("shop/cart", {
        prods: products,
        pageTitle: "your cart",
        path: "/cart",
      });
    });
  }

  Cart.getCart((cart) => {
    Product.fetchAll((products) => {
      const cardProducts = [];
      for (product of products) {
        const cartProductData = cart.products.find(
          (prod) => prod.id == product.id,
        );

        if (cartProductData) {
          cardProducts.push({ productData: product, qty: cartProductData.qty });
        }
      }

      //  console.log(cardProducts);

      res.render("shop/cart", {
        products: cardProducts,
        pageTitle: "your cart",
        path: "/cart",
      });
    });
  });
};

exports.postCart = (req, res, next) => {
  const prodId = req.body.productId;

  Product.findById(prodId, (product) => {
    Cart.addProducts(prodId, product.price);
  });

  res.redirect("/");
};

exports.postCartDelete = (req, res, next) => {
  const productId = req.body.productId;
  Product.findById(productId, (product) => {
    const { price } = product;
    Cart.deleteProduct(productId, price, () => {
      res.redirect("/cart");
    });
  });
};

exports.getOrders = (req, res, next) => {
  res.render("shop/orders", {
    pageTitle: "your orders",
    path: "/orders",
  });
};

exports.getCheckout = (req, res, next) => {
  res.render("shop/checkout", {
    pageTitle: "Checkout",
    path: "/checkout",
  });
};
