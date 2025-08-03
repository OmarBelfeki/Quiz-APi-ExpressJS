const express = require("express");
const Question = require("../models/Question")
const router = express.Router();

router.post("/", async (req, res) => {
    try{
        const question = await Question.create(req.body);
        res.status(201).json(question);
    }catch(err){
        res.status(400).json({error: err.message});
    }
});

router.get("/:category/random/:count", async (req, res) => {
    try{
        const {category, count} = req.params;
        const questions = await Question.aggregate([
            {$match: {category}},
            {$sample: {size: parseInt(count)}}
        ]);
        res.json(questions);
    }catch(err){
        res.status(500).json({error: err.message});
    }
});

router.get("/", async (req, res) => {
    const questions = await Question.find();
    res.json(questions);
})
