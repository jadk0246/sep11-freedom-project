// const express = require('express');
// const app = express();
const PORT = 3000;
// const path = require('path');

// // app.use(express.static('public'));
// app.use('/',express.static(path.join(__dirname, 'public')));
// app.use('/static', express.static(path.join(__dirname, 'files')));
// var foo = require('file.json');

// function getJson(req, res, next){
//     res.send(foo);
// }
// getJson();

// // app.get('/', (req, res) => {
// //     res.send('Hello, Geeks!');
// // });

// app.listen(PORT, () => {
//     console.log(`Server is listening at http://localhost:${PORT}`);
// });

const express = require("express");
const { readFile } = require("node:fs/promises");
const app = express();

app.get("/users/:id", async (req, res) => {
  try {
    const text = await readFile("./data.json", "utf8");
    const users = JSON.parse(text);
    const user = users.find((item) => item.id === req.params.id);

    if (!user) return res.sendStatus(404);
    res.json(user);
  } catch {
    res.sendStatus(500);
  }
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});


