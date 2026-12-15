const express = require('express');
const fs = require('fs');
const path = require('path');
//import express from "express"
const router = express.Router();


router.get('/', (req, res) => {
    res.render("files/index");
});

router.get('/new', (req, res) => {
    res.render("files/new");
});
const filepath = path.join(__dirname, '..' ,'my files', 'shhhh-secret.txt');
router.get('/something', (req, res) => {
   fs.readFile(filepath, (err, data) => {
      if (err) {
         res.status(500).send('Error reading file');
      } else {
         res.send(data);
      }
   });
});




module.exports = router;