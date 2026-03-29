const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('<h1>Hello from Node.js! (Variant 10)</h1>'));
app.listen(3000, '0.0.0.0');