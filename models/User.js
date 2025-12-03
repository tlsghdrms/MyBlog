const mongoose = require("mongoose");

// 스키마 정의
const userSchema = new mongoose.Schema({
        // 아이디
        username: {
            type: String,
            required: true,
            unique: true
        },
        // 비밀번호
        password: {
            type: String,
            required: true
        }
});

// 스키마를 모델로 내보내기
module.exports = mongoose.model("User", userSchema);