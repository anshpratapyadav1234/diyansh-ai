const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://anshyaduvanshi051_db_user:123456789ANSH@cluster0.oskvapy.mongodb.net/?appName=Cluster0",
    {
      dbName: "DIYANSH_AI",
    }
  )
  .then(() => {
    console.log("CONNECTED");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });