const express = require("express");
const healthRouter = require("./healthRouter");

const router = express.Router();

// 여기서 프리픽스별로 라우터를 계속 추가해 나감
router.use("/health", healthRouter);

// 예시)
// router.use("/auth", authRouter);
// router.use("/users", usersRouter);

module.exports = router;