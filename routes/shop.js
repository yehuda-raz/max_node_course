const express = require("express");
const path = require("path");
const router = express.Router();

const rootDir = require("../util/path");
const shopController = require("../controllers/shop");
const Cart = require("../models/cart");

router.get("/", shopController.getIndex);
router.get("/products", shopController.getProducts);
router.get("/products/:productId", shopController.getProduct);

router.get("/cart", shopController.getCart);

router.post("/cart", shopController.postCart);
router.post("/cart-delete-item", shopController.postCartDelete);
router.get("/orders", shopController.getOrders);
router.get("/checkout", shopController.getCheckout);

module.exports = router;
