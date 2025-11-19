import React from "react";
import { useTodoListLogic } from "./TodoList.hook";

const TodoList = () => {
  const { enteredItem, setEnteredItem, handleAdd } = useTodoListLogic();

  return (
    <>
      <div className="flex justify-between ">
        <input
          type="text"
          placeholder="Enter item to add"
          onChange={(e) => setEnteredItem(e.target.value)}
          value={enteredItem}
        />
        <button onClick={handleAdd}>Add Item</button>
      </div>
    </>
  );
};

export default TodoList;
