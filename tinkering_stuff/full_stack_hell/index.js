const express = require('express');
// import express from "express"
const app = express();
const port = 3001;
// import expressLayouts from "express-ejs-layouts"
const expressLayouts = require('express-ejs-layouts');
// importing routes
const fileRouter = require ('./routes/files')
const indexRouter = require('./routes/index');

//setting up express
app.set ('view engine', 'ejs');
app.set ('views', __dirname + '/views');
app.set('layout', 'layouts/layout');
app.use(expressLayouts);
app.use(express.static('public'));
app.use('/', indexRouter);
app.use('/files', fileRouter);

app.listen(process.env.PORT || port);

console.log(`Server is running on port http://localhost:${port}`);