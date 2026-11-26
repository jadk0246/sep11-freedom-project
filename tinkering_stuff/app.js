const express = require('express');
const app = express();
const PORT = 3000;

// app.use(express.static('public'));
app.use(express.static('public'));
app.use('/static', express.static('files'));
// app.get('/', (req, res) => {
//     res.send('Hello, Geeks!');
// });

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});


