const express = require("express");
const app = express();
const port = 3000;

const API_URL = "https://jsonplaceholder.typicode.com/posts";
let posts = [];

// fetch(API_URL)
//   .then((response) => response.json())
//   .then(function (data) {
//     // console.log(data);
//     posts = data;
//   })

retrievingPosts();

async function retrievingPosts() {
    const response = await fetch(API_URL);
    const data = await response.json();

    posts = data;
};

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.listen(port, () =>{
    console.log(`Your app is listening on port ${port}`);
})

app.get("/posts", (req, res) => {
    res.send(posts);
})