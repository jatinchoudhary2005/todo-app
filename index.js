const express = require('express');
const path = require("path");
const bodyParser = require('body-parser');
const app = express();
const expressLayouts = require("express-ejs-layouts");

const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// Set EJS
app.set('view engine', 'ejs');
app.use(expressLayouts);

app.use(express.static(path.join(__dirname,"public")));

// Tasks array
let tasks = [];

// Routes
app.get('/', (req, res) => {
    res.render('index', { tasks: tasks });
});

app.post('/add-task', (req, res) => {
    const task = req.body.task;
    if(task) tasks.push(task);
    res.redirect('/');
});

app.post('/delete-task', (req, res) => {
    const taskIndex = req.body.index;
    tasks.splice(taskIndex, 1);
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});