// so much empty

// add constants for each ID inside the HTML Elements
const postForm = document.getElementById("postForm");
const titleInput = document.getElementById("titleInput");
const bodyInput = document.getElementById("bodyInput");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const fetchButton = document.getElementById("fetchButton");
const error = document.getElementById("error");
const postList = document.getElementById("postList");

fetch("https://jsonplaceholder.typicode.com/posts").then(response => {
  response.json().then(data => {
    console.log(data); // to see how the data is loaded
  })
})
