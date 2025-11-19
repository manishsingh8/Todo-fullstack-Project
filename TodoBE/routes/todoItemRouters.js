const express = require("express");

const todoItemController = require("../controllers/todoItemController");

const todoItemRouter = express.Router();

todoItemRouter.post("/add-item", todoItemController.postAddItem);

module.exports = todoItemRouter;
