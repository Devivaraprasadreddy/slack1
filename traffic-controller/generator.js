const axios = require("axios");

let load = 5; // starting load

async function generateTraffic() {
  try {
    // Call backend APIs
    for (let i = 0; i < load; i++) {
      await axios.post("http://backend:3000/api/todos", { text: "Task " + Date.now() });
      await axios.get("http://backend:3000/api/todos");
    }

    // Check CPU metric
    const res = await axios.get("http://backend:3000/metrics");
    const cpuLine = res.data.split("\n").find(line => line.startsWith("todo_app_cpu_usage"));
    if (!cpuLine) return console.log("No CPU metric found");
    const cpuUsage = parseFloat(cpuLine.split(" ")[1]);

    console.log(`CPU Usage: ${cpuUsage.toFixed(2)}% | Load: ${load}`);

    if (cpuUsage > 70) {
      console.log("High CPU → reducing load");
      load = Math.max(5, load - 2);
    } else if (cpuUsage < 30) {
      console.log("Low CPU → increasing load");
      load += 2;
    }
  } catch (err) {
    console.error("Error generating traffic:", err.message);
  }
}

setInterval(generateTraffic, 5000);
