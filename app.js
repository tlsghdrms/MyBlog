// 환경정보 라이브러리 불러오기
require("dotenv").config();

// 다양한 라이브러리 불러오기
const express = require("express");
const expressLayouts = require("express-ejs-layouts");
const connectDb = require("./config/db");

// app 서버 생성
const app = express();

// 포트번호 설정(PORT 변수를 사용하거나 3000번 사용)
const port = process.env.PORT || 3000;

// DB 연결
connectDb();

// EJS 뷰 엔진 설정
app.use(expressLayouts);
app.set("view engine", "ejs"); // 엔진 선택
app.set("views", "./views"); // 뷰화면 폴더 지정

// 미들웨어 등록
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/', require('./routes/main')); // 사용자
app.use("/", require("./routes/admin")); // 관리자

// 서버 실행
app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});