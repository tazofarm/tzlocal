// 모든 스키마를 require하여 mongoose.model로 등록되게 하고,
// 최종적으로 mongoose.models를 export하는 패턴

require("./User"); // 등록용

const mongoose = require("mongoose");

module.exports = {
  mongoose,
  User: mongoose.model("User"),
};