const path = require("path");

const express = require("express");
const bodyParser = require("body-parser");

const app = express();

const errorController = require("./controllers/error");
app.set("view engine", "ejs");
app.set("views", "views");

const rootDir = require("./util/path");

const adminRoutes = require("./routes/admin");
const shopRoutes = require("./routes/shop");

app.use(bodyParser.urlencoded({ extended: false })); /// קורא נתונים בצורה של  application/x-www-form-urlencoded  שטפסי HTML שולחים.
app.use(express.static(path.join(rootDir, "public"))); // נותן אפשרות לייצר route לתוך תיקייה הזו להגשת כלל הקבצים ששם . css ' js ' imges

app.use("/admin", adminRoutes);
app.use(shopRoutes);

app.use(errorController.get404);
app.listen(3001);
