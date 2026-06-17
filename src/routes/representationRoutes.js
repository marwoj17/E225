const express = require("express");
const router = express.Router();

const controller = require("../controllers/representationController");

router.get("/", (req, res) => res.render("index"));

router.get("/reprezentacje", controller.getRepresentations);
router.get("/reprezentacje/add", controller.addForm);
router.post("/reprezentacje/add", controller.createRepresentation);

router.get("/reprezentacje/:id", controller.getRepresentation);
router.get("/reprezentacje/edit/:id", controller.editForm);
router.post("/reprezentacje/edit/:id", controller.updateRepresentation);

router.get("/reprezentacje/delete/:id", controller.deleteRepresentation);

module.exports = router;
