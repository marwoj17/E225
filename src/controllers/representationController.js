const Representation = require("../models/representationModel");
const bcrypt = require("bcrypt");

exports.getRepresentations = async (req, res) => {
    const { group, sort } = req.query;

    let filter = {};
    if (group) filter.group = group.trim().toUpperCase();

    let sortOption = {};
    if (sort === "country") sortOption.country = 1;
    if (sort === "group") sortOption.group = 1;
    if (sort === "titles") sortOption.titles = -1;

    const representations = await Representation.find(filter).sort(sortOption);

    res.render("list", {
        representations,
        group: group || "",
        sort: sort || "country"
    });
};

exports.addForm = (req, res) => {
    res.render("add");
};

exports.createRepresentation = async (req, res) => {
    const { country, coach, group, titles, password } = req.body;

    if (!country || !password) {
        return res.render("error", { message: "Brak wymaganych danych" });
    }

    const hashed = await bcrypt.hash(password, 10);

    await Representation.create({
        country,
        coach,
        group: group ? group.trim().toUpperCase() : group,
        titles,
        password: hashed
    });

    res.redirect("/reprezentacje");
};

exports.getRepresentation = async (req, res) => {
    const representation = await Representation.findById(req.params.id);
    res.render("details", { representation });
};

exports.editForm = async (req, res) => {
    const representation = await Representation.findById(req.params.id);
    res.render("edit", { representation });
};

exports.updateRepresentation = async (req, res) => {
    const { country, coach, group, titles } = req.body;

    await Representation.findByIdAndUpdate(req.params.id, {
        country,
        coach,
        group: group ? group.trim().toUpperCase() : group,
        titles
    });

    res.redirect("/reprezentacje");
};

exports.deleteRepresentation = async (req, res) => {
    await Representation.findByIdAndDelete(req.params.id);
    res.redirect("/reprezentacje");
};
