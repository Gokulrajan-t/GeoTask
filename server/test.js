const mongoose = require("mongoose");

const uri =
  "mongodb+srv://Gokul:Gokul%402005@cluster0.4vxxadj.mongodb.net/geotask?retryWrites=true&w=majority&appName=Cluster0";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected Successfully");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });