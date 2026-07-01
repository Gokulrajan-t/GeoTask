const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");
    console.log("URI:", process.env.MONGO_URI);

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("=================================");
    console.log("✅ MongoDB Connected Successfully");
    console.log("Host:", conn.connection.host);
    console.log("Database:", conn.connection.name);
    console.log("=================================");
  } catch (error) {
    console.log("=================================");
    console.log("❌ MongoDB Connection Failed");
    console.log("Name:", error.name);
    console.log("Message:", error.message);
    console.log("Code:", error.code);
    console.log("Stack:");
    console.log(error.stack);
    console.log("=================================");
    process.exit(1);
  }
};

module.exports = connectDB;