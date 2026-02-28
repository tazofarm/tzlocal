const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    ok: true,
    service: "tzlocalback",
    entry: "main.js",
    time: new Date(),
  });
});

module.exports = router;