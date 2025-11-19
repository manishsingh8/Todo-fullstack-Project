const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const todoItemRouter = require("./routes/todoItemRouters");

const DB_PATH =
  "mongodb+srv://todoapp:root@todoapp.svb4tdp.mongodb.net/todoapp";
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json()); // Required to parse req.body

// ✅ Use router
app.use("/api/todo", todoItemRouter);

mongoose
  .connect(DB_PATH)
  .then(() => {
    app.listen(PORT, () => {
      console.log("✅ Connected to DB & Server running on port", PORT);
    });
  })
  .catch((err) => {
    console.log("❌ Error while connecting to Database:", err.message);
  });
