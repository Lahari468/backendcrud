const mongoose = require("mongoose");
const Dog = require("../models/Dog");
const { getRandomDog } = require("../services/dogApi");

exports.addDog = async (req, res) => {
    try {

        const dog = await getRandomDog();

        const savedDog = await Dog.create({
            breed: dog.breed,
            image: req.file?.path || dog.image,
            nickname: req.body.nickname,
        });

        res.status(201).json({
            message: "Dog added successfully",
            dog: savedDog,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.getAllDogs = async (req, res) => {
    try {

        const dogs = await Dog.find();

        res.status(200).json({
            message: "All Dogs",
            dogs,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.getDogById = async (req, res) => {
    try {

        const dog = await Dog.findById(req.params.id);

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found",
            });
        }

        res.status(200).json({
            message: "Dog details",
            dog,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.updateDog = async (req, res) => {
    try {

        const updateBody = {
            nickname: req.body.nickname,
        };

        if (req.body.image) {
            updateBody.image = req.body.image;
        }

        const dog = await Dog.findByIdAndUpdate(
            req.params.id,
            updateBody,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found",
            });
        }

        res.status(200).json({
            message: "Dog updated",
            dog,
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};

exports.deleteDog = async (req, res) => {
    try {

        const dog = await Dog.findByIdAndDelete(req.params.id);

        if (!dog) {
            return res.status(404).json({
                message: "Dog not found",
            });
        }

        res.status(200).json({
            message: "Dog deleted",
        });

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};