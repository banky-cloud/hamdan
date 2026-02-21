const express = require('express');
const path = require('path');

const app = express();

// Serve static files from React build folder


// Handle React routing (SPA fallback)
app.use(express.static(path.join(__dirname, './client/build')));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, './client/build/index.html'));
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});