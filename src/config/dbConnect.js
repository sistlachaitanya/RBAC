const mongoose = require("mongoose");

async function dbConnect() {
  try {
    const connect = await mongoose.connect("mongodb://127.0.0.1/rbac");
    console.log(
      `✅ Database Connected: ${connect.connection.host}, ${connect.connection.name}`
    );
  } catch (err) {
    console.error("❌ Database Connection Failed:", err);
  }
}

module.exports = dbConnect;
