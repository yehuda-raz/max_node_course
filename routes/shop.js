const express = require("express");
const path = require("path");
const router = express.Router();

const rootDir = require("../util/path");
const productController = require("../controllers/products");

router.get("/", productController.getAddProducts);

module.exports = router;
