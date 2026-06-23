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
  response.json()
    .then(data => {
      console.log(data); // to see how the data is loaded
      fetchButton.addEventListener("click", () => {
        postList.innerHTML = `<h1>Loading...</h1>
        `;

        setTimeout(() => { // added a second delay from posts loading

          postList.innerHTML = ""; // clear existing content
          for (let i = 0; i < 5; i++) {
            const h3 = document.createElement("h3"); // create h3 element
            h3.textContent = data[i].title;

            const p = document.createElement("p");
            p.textContent = data[i].body;

            postList.appendChild(h3); // added text content to h3 element 
            postList.appendChild(p);

          }
        }, 1000);

      });
    })
})
