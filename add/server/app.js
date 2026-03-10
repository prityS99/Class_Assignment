require("dotenv").config();
const express = require("express");
const path = require("path");
// const cors = require("cors");
const DatabaseConnection = require("./app/config/dbcon");

// console.log(path);

const app = express();

DatabaseConnection();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

//AUTH //
const authRoute = require("./app/routes/auth");
app.use("/app/v1", authRoute);

//PRODUCT//
const productRoute = require("./app/routes/product");
app.use("/app", productRoute);




const port = 4002
app.listen(port, () => {
  console.log("server is running in this port", port);
});
