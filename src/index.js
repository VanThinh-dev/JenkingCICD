const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Docker Node.js App</title>
    </head>
    <body>
      <h1>Hello from Docker + Node.js + Volume!</h1>
      <p>This is a sample HTML response from your Node.js app.</p>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
