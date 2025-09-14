const express = require('express');
const client = require('prom-client');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });

// Custom metrics
const cpuGauge = new client.Gauge({ name: 'todo_app_cpu_usage', help: 'CPU usage in %' });
const memGauge = new client.Gauge({ name: 'todo_app_memory_usage', help: 'Memory usage in %' });
const httpRequestDuration = new client.Histogram({
  name: 'http_request_latency_seconds',
  help: 'Request latency in seconds',
  buckets: [0.1, 0.5, 1, 2, 5]
});

// Fake CPU usage increase
function simulateCPU() {
  let usage = Math.random() * 100;
  cpuGauge.set(usage);
  memGauge.set(Math.random() * 100);
}
setInterval(simulateCPU, 5000);

// Routes
let todos = [];

app.get('/api/todos', (req, res) => {
  const end = httpRequestDuration.startTimer();
  res.json(todos);
  end();
});

app.post('/api/todos', (req, res) => {
  const end = httpRequestDuration.startTimer();
  todos.push(req.body);
  res.json({ message: 'Added successfully!' });
  end();
});

app.delete('/api/todos/:id', (req, res) => {
  const end = httpRequestDuration.startTimer();
  todos = todos.filter((_, i) => i != req.params.id);
  res.json({ message: 'Deleted successfully!' });
  end();
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(3000, () => console.log("Backend running on :3000"));
