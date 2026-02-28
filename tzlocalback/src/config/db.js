const mongoose = require("mongoose");

async function connectDB(mongoUri) {
  if (!mongoUri) throw new Error("MONGO_URI is missing");

  mongoose.set("strictQuery", true);

  await mongoose.connect(mongoUri, {
    // mongoose v6+는 기본값이 좋아서 옵션 거의 불필요
  });

  console.log("✅ MongoDB connected");
}

module.exports = { connectDB };