const express = require('express');
const os = require('os');

const app = express();
const port = 3000;

app.get('/', (req, res) => {

  const studentName = "Your Name";   // change your name here

  const ipAddress = Object.values(os.networkInterfaces())
    .flat()
    .find(i => i.family === 'IPv4' && !i.internal)?.address || "IP not found";

  const dateTime = new Date().toLocaleString();

  res.send(`
    <h1>Node + Express App</h1>
    <p><b>Student Name:</b> ${studentName}</p>
    <p><b>System IP:</b> ${ipAddress}</p>
    <p><b>Date & Time:</b> ${dateTime}</p>
  `);
});

app.listen(port, () => {
  console.log("Server running at http://localhost:{$port}");
});
