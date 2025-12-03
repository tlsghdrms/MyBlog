const express = require('express');
const router = express.Router();
const mainLayout = "../views/layouts/mainLayout"
const Post = require("../models/Post");
const asyncHandler = require("express-async-handler");

// GET /, /home
router.get(['/', '/home'], asyncHandler(async (req, res) => {
    const locals = { title: "Home" }; // locals.title이 Home이 됨
    const data = await Post.find();
    res.render('index', { locals, data, layout: mainLayout });
}));

router.get('/about', (req, res) => {
    res.render('about', {layout: mainLayout });
});

// GET /post/:id
router.get('/post/:id', asyncHandler(async (req, res) => {
    const locals = { title: "Post" };
    const data = await Post.findOne({ _id: req.params.id });
    res.render('post', { locals, data, layout: mainLayout });
}));

module.exports = router;