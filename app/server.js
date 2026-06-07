const express = require('express');
const app = express();
const PORT = 3000;

// Mengambil nama ID container dari Environment Variable Docker
const SERVER_NAME = process.env.SERVER_NAME || "Unknown Server";

app.get('/', (req, res) => {
    console.log(`Menerima request di ${SERVER_NAME}`);
    res.send(`Halo! Request kamu ditangani oleh: **${SERVER_NAME}**\n`);
});

app.listen(PORT, () => {
    console.log(`${SERVER_NAME} berjalan di port ${PORT}`);
});