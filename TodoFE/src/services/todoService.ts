export const addItem = async (item: any) => {
  try {
    const response = await fetch("http://localhost:3001/api/todo/add-item", {
      method: "POST", // ✅ important!
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error saving todo item:", err);
    throw err;
  }
};
