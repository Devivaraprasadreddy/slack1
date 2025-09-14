const axios = require("axios");

async function generateLoad() {
  while (true) {
    try {
      await axios.get("http://backend:3000/api/todos");
      await axios.post("http://backend:3000/api/todos", { text: "Task" });
      await axios.delete("http://backend:3000/api/todos/0");
    } catch (err) {
      console.error("Error:", err.message);
    }
    await new Promise(r => setTimeout(r, 500));
  }
}
generateLoad();
