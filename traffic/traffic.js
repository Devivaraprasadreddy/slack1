const axios = require("axios");

const TARGET = process.env.TARGET_URL || "http://backend:5000"; // backend service

async function generateTraffic() {
  try {
    // Add new todo item
    await axios.post(`${TARGET}/api/todos`, { task: "Traffic test task" });
    console.log("Added a todo");

    // Fetch todos
    const res = await axios.get(`${TARGET}/api/todos`);
    console.log(`Fetched ${res.data.length} todos`);

    // Random delete
    if (res.data.length > 0) {
      const id = res.data[0].id;
      await axios.delete(`${TARGET}/api/todos/${id}`);
      console.log(`Deleted todo ${id}`);
    }
  } catch (err) {
    console.error("Error generating traffic:", err.message);
  }
}

// Run every 2 seconds
setInterval(generateTraffic, 2000);
