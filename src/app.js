const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

const representationRoutes = require("./routes/representationRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/worldCupDB")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err));

app.use("/", representationRoutes);
app.use(errorMiddleware);

app.listen(3000, () => console.log("Server działa na http://localhost:3000"));
