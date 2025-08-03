const express = require("express");
const User = require("../models/User");
const Question = require("../models/Question");
const router = express.Router();


router.post("/register", async (req, res) => {
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);
    }catch(err){
        res.status(400).json({error: err.message});
    }
});


router.post("/:userId/answer", async (req, res) => {
    try{
        const {questionId, answer} = req.body;
        const user = await User.findById(req.params.userId);
        const question = await Question.findById(questionId);

        if(!user || !question){
            return res.status(404).json({error: "User or Question not found"});
        }

        if(!user.answeredQuestions.includes(questionId)){
            if(answer === question.correctAnswer){
                user.score += 1;
            }
            user.answeredQuestions.push(questionId);
            await user.save()
        }

        res.json({score: user.score});
    }catch(err){
        res.status(500).json({error: err.message})
    }
});


router.get("/:userId/progress", async (req, res) => {
    const user = await User.findById(req.params.userId).populate("answeredQuestions");
    if(!user) return res.status(404).json({error: "User not found"});

    res.json({
        username: user.username,
        score: user.score,
        answeredQuestion: user.answeredQuestions.length
    })
});

module.exports = router;