// tzlocalback/main.js


const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");
const apiRouter = require("./routes"); // routes/index.js
require("./models"); // models/index.js (모델 등록/묶음)

const app = express();

/*
  ===============================
  기본 미들웨어
  ===============================
*/

// CORS 설정
app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

// JSON Body 파싱
app.use(express.json());

/*
  ===============================
  기본 테스트 라우터 (기존 유지)
  ===============================
*/

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    message: "tzlocalback main.js running",
    time: new Date(),
  });
});

/*
  ===============================
  API 라우터 (index로 묶어서 마운트)
  /api 아래로 routes/index.js가 연결됨
  ===============================
*/

app.use("/api", apiRouter);

/*
  ===============================
  404 / 에러 핸들러
  ===============================
*/

// Not Found
app.use((req, res) => {
  res.status(404).json({ ok: false, message: "Not Found" });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Error:", err);
  res.status(500).json({ ok: false, message: err.message || "Server Error" });
});

/*
  ===============================
  서버 실행 (+ DB 연결)
  ===============================
*/

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  // MongoDB 연결 (MONGO_URI는 .env에 있어야 함)
  if (process.env.MONGO_URI) {
    await connectDB(process.env.MONGO_URI);
  } else {
    console.log("⚠️  MONGO_URI not set. Skipping DB connect.");
  }

  app.listen(PORT, () => {
    console.log(`🚀 API Server running at http://localhost:${PORT}`);
  });
}

bootstrap().catch((e) => {
  console.error("❌ Bootstrap failed:", e);
  process.exit(1);
});