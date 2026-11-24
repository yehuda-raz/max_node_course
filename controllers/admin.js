const Product = require("../models/product");

exports.getAddProduct = (req, res, next) => {
  //Option 1  res.sendFile(path.join(__dirname, "../", "views", "add-product.html"));
  //Option 2 res.sendFile(path.join(rootDir, "views", "add-product.html"));

  res.render("admin/add-product", {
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
  Product.fetchAll((products) => {
    res.render("admin/products", {
      prods: products,
      pageTitle: "Admin products",
      path: "Admin products",
    });
  });
};
