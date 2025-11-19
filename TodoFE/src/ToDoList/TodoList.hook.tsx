import { useState } from "react";

export const useTodoListLogic = () => {
  const [enteredItem, setEnteredItem] = useState("");

  const handleAdd = async () => {
    try {
      const response = await fetch("http://localhost:3001/api/todo/add-item", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title: enteredItem }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Data from server:", data);

      setEnteredItem("");
    } catch (err) {
      console.error("Error saving todo item:", err);
    }
  };

  return {
    enteredItem,
    setEnteredItem,
    handleAdd,
  };
};
