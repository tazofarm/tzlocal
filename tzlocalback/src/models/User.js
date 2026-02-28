const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    phone: { type: String, index: true },       // E.164 같은 정규화는 나중에 hooks로 확장 가능
    name: { type: String, default: "" },
    birth: { type: String, default: "" },       // "YYYY-MM-DD" 같은 문자열로 시작 (원하면 Date로)
  },
  { timestamps: true }
);

mongoose.model("User", UserSchema);