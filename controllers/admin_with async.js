const Product = require("../models/product");

exports.getAddProduct = (req, res, next) => {
  res.render("admin/add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
    formsCSS: true,
    productCSS: true,
    activeAddProduct: true,
  });
};

exports.postAddProduct = (req, res, next) => {
  const { title, imageUrl, price, description } = req.body;
  //console.log(req.body);
  const product = new Product(title, imageUrl, price, description);
  product.save();
  res.redirect("/");
};

exports.getAddProducts = async (req, res, next) => {
  try {
    const products = await Product.fetchAll();
    if (!products) {
      return res.status(404).send("Product not found");
    }
    res.render("admin/products", {
      prods: products,
      pageTitle: "Admin products",
      path: "Admin products",
    });
  } catch (err) {
    next(err);
  }
};
