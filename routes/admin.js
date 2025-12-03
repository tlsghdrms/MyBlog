const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const adminLayout = "../views/layouts/adminLayout";
const adminLayout2 = "../views/layouts/adminLayout-nologout";
const bcrypt = require("bcrypt");
const User = require("../models/User");

// GET /admin
router.get("/admin", (req, res) => {
    const locals = { title: "관리자 페이지" };
    res.render("admin/index", { locals, layout: adminLayout2 });
});

// POST /admin
router.post("/admin", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin") {
        res.send("Success");
    } else {
        res.send("Fail");
    }
});

// // GET /register
// router.get("/register", asyncHandler(async(req, res) => {
//     res.render("admin/register", { layout: adminLayout2 });
// }));

// // POST /register
// router.post("/register", asyncHandler(async(req, res) => {
//     // 중복 username 검사
//     const existingUser = await User.findOne({ username: req.body.username });
//     if (existingUser) {
//         return res.status(400).json({ message: "이미 있는 아이디입니다." });
//     }

//     const hashedPassword = await bcrypt.hash(req.body.password, 10);
//     const user = await User.create({
//         username: req.body.username,
//         password: hashedPassword,
//     });
//     res.json(`user created: ${user}`);
// }));

module.exports = router;