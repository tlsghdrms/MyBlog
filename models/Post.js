const mongoose = require("mongoose");

// 스키마 정의
const PostSchema = new mongoose.Schema({
    // 게시물 제목
    title: {
        type: String,
        required: true
    },
    // 게시물 내용
    body: {
        type: String,
        required: true
    },
    // 게시물 작성일
    createdAt: {
        type: Date,
        default: Date.now()
    }
});

// 스키마를 모델로 내보내기
module.exports = mongoose.model("Post", PostSchema);