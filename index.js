const express = require('express');
const app = express();

app.use(express.json());

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({ message: "API is running" });
});

// Health endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ message: "healthy" });
});

// Me endpoint
app.get('/me', (req, res) => {
  res.status(200).json({
    name: "Chiamaka Bernadine",
    email: "bernadinemakas@gmail.com",
    github: "https://github.com/bernadinemakas-gif"
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
