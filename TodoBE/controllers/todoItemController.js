const TodoItem = require("../models/todoItemModel");

exports.postAddItem = async (req, res, next) => {
  console.log(req.body, "body");
  try {
    const { title, status } = req.body;
    const newItem = new TodoItem({ title, status });
    await newItem.save();

    const allItems = await TodoItem.find();

    res.status(201).json({
      message: "Todo item saved successfully",
      data: allItems,
    });
  } catch (err) {
    console.error("Error saving todo item:", err);
    res.status(500).json({ message: "Error saving todo item", error: err });
  }
};
