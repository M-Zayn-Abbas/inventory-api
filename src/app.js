const express = require('express');
const client = require('prom-client');
const { calculateStock } = require('./stock');

const app = express();
app.use(express.json());

// Collect default Node.js process metrics (CPU, memory, event loop, GC...)
client.collectDefaultMetrics({ prefix: 'inventory_api_' });

// Q3 (b) Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

// (a) Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

// (b) Remaining stock = quantity - sold
app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};
  try {
    const remaining = calculateStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Invalid JSON body -> 400
app.use((err, req, res, next) => {
  res.status(400).json({ error: 'Invalid JSON body' });
});

module.exports = app;
