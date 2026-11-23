const Product = require("../models/product");

exports.getAddProduct = (req, res, next) => {
  //Option 1  res.sendFile(path.join(__dirname, "../", "views", "add-product.html"));
  //Option 2 res.sendFile(path.join(rootDir, "views", "add-product.html"));

  res.render("add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
    formsCSS: true,
    productCSS: true,
    activeAddProduct: true,
  });
};

exports.postAddProduct = (req, res, next) => {
  //console.log(req.body);
  const product = new Product(req.body.title);
  product.save();
  res.redirect("/");
};

exports.getAddProducts = (req, res, next) => {
  //const dir = path.join(__dirname, "../", "views", "shop.html");
  // const dir = path.join(rootDir, "views", "shop.html");
  // res.sendFile(dir);

  //בגרסה ששמנו את המוצרים במערך שמשך אותם מעצמו
  // const products = Product.fetchAll();
  // res.render("shop", {
  //   prods: products,
  //   pageTitle: "Shop",
  //   path: "/",
  //   hasProducts: products.length > 0,
  //   activeShop: true,
  //   productCSS: true,
  // });

  Product.fetchAll((products) => {
    res.render("shop", {
      prods: products,
      pageTitle: "Shop",
      path: "/",
      hasProducts: products.length > 0,
      activeShop: true,
      productCSS: true,
    });
  });
};
