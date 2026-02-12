// const http = require("http");


// const server = http.createServer((req, res) => {
//  res.write("Hello Tushar! Node.js is running 🚀");
//  res.end();
// });


// server.listen(3000, () => {
//  console.log("Server running at http://localhost:3000");
// });

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/atm_project")
    .then(() => console.log("Connected to Mongodb"))
    .catch((err) => console.error("Could not connect to MongoDB", err));

    app.use('/api', require('./routes/accountRoute'));



app.listen(3000, () => {
 console.log("Server running at http://localhost:3000");
});

app.get("/", (req, res) => {
 res.send("Hello Tushar! Express.js is running 🚀");
});